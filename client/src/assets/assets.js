import { IconBriefcase, IconCode, IconDoc, IconLetter, IconTarget } from '../components/icons'

export const AiToolsData = [
    {
        title: 'Resume Analyzer',
        description: 'Upload your resume (PDF) to get ATS scoring, gap analysis, and keyword improvements.',
        Icon: IconDoc,
        path: '/app/resumeanalyzer'
    },
    {
        title: 'Cover Letter Generator',
        description: 'Paste a job description to generate a tailored, persuasive cover letter in seconds.',
        Icon: IconLetter,
        path: '/app/coverlettergenerator'
    },
    {
        title: 'Job Fit Scorer',
        description: 'Analyze how well your current profile matches a specific job description.',
        Icon: IconTarget,
        path: '/app/jobfitanalyzer'
    },
    {
        title: 'Project Bullet Enhancer',
        description: 'Turn your GitHub project descriptions into punchy, metric-driven resume bullet points.',
        Icon: IconCode,
        path: '/app/projectbulletgenerator'
    },
    // Optional: Placeholder for future features to make the grid look full
    {
        title: 'Interview Prep (Coming Soon)',
        description: 'Practice with AI-generated questions specific to your tech stack.',
        Icon: IconBriefcase,
        path: '#'
    }
];
