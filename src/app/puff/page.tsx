import type { Metadata } from 'next';
import PuffExperience from '../../components/PuffExperience';
const isNewDesign = process.env.NEXT_PUBLIC_NEW_DESIGN === 'true';
export const metadata: Metadata = {
    title: isNewDesign ? 'Puff · Janvi' : 'Puff · Janvi Chaturvedi',
    description: 'Meet Puff: a little cloud who drifts around the page, keeps out of the way of the words, and shares whatever she is thinking.',
};
export default function PuffPage() {
    return <PuffExperience />;
}
