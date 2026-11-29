import type { Metadata } from 'next';
import PuffExperience from '../../components/PuffExperience';
export const metadata: Metadata = {
    title: 'Puff · Janvi Chaturvedi',
    description: 'Meet Puff: a little cloud who drifts around the page, keeps out of the way of the words, and shares whatever she is thinking.',
};
export default function PuffPage() {
    return <PuffExperience />;
}
