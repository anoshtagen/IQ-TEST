import Quiz from '@/components/Quiz';

export const metadata = {
    title: 'Official IQ Test | Assessment',
    description: 'Take the 20-minute cognitive assessment.',
};

export default function QuizPage() {
    return (
        <main className="min-h-screen bg-white flex flex-col items-center justify-center p-6 sm:p-24">
            <Quiz />
        </main>
    );
}
