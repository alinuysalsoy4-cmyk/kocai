import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { calculateNet } from '@/lib/curriculum';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Oturum açmanız gerekiyor.' }, { status: 401 });
    }

    const body = await request.json();
    const { examName, examType, examDate, publisher, subjects } = body;

    if (!examName || !examType || !examDate || !subjects?.length) {
      return NextResponse.json({ error: 'Zorunlu alanlar eksik.' }, { status: 400 });
    }

    // Create exam with subjects in a transaction
    const mockExam = await prisma.$transaction(async (tx) => {
      const exam = await tx.mockExam.create({
        data: {
          userId: session.user.id,
          examName,
          examType,
          examDate: new Date(examDate),
          publisher: publisher || null,
        },
      });

      await tx.subjectResult.createMany({
        data: subjects.map((s: any) => {
          const net = calculateNet(s.correct, s.wrong, examType);
          return {
            mockExamId: exam.id,
            subject: s.subject,
            topic: s.topic || null,
            correct: parseInt(s.correct) || 0,
            wrong: parseInt(s.wrong) || 0,
            empty: parseInt(s.empty) || 0,
            totalQuestions: (parseInt(s.correct) || 0) + (parseInt(s.wrong) || 0) + (parseInt(s.empty) || 0),
            net,
          };
        }),
      });

      return exam;
    });

    return NextResponse.json({ id: mockExam.id, message: 'Deneme kaydedildi!' }, { status: 201 });
  } catch (err) {
    console.error('[mock-exam POST]', err);
    return NextResponse.json({ error: 'Sunucu hatası.' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Oturum açmanız gerekiyor.' }, { status: 401 });
    }

    const exams = await prisma.mockExam.findMany({
      where: { userId: session.user.id },
      include: { subjectResults: true },
      orderBy: { examDate: 'desc' },
    });

    return NextResponse.json(exams);
  } catch (err) {
    console.error('[mock-exam GET]', err);
    return NextResponse.json({ error: 'Sunucu hatası.' }, { status: 500 });
  }
}
