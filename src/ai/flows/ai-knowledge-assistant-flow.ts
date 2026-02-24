'use server';
/**
 * @fileOverview An AI chatbot flow that answers questions about Mukhammadzokhid's professional background.
 *
 * - aiKnowledgeAssistant - A function that handles user questions about Mukhammadzokhid.
 * - AIKnowledgeAssistantInput - The input type for the aiKnowledgeAssistant function.
 * - AIKnowledgeAssistantOutput - The return type for the aiKnowledgeAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIKnowledgeAssistantInputSchema = z
  .string()
  .describe('The user\'s question about Mukhammadzokhid.');
export type AIKnowledgeAssistantInput = z.infer<
  typeof AIKnowledgeAssistantInputSchema
>;

const AIKnowledgeAssistantOutputSchema = z
  .string()
  .describe('The AI\'s answer to the user\'s question.');
export type AIKnowledgeAssistantOutput = z.infer<
  typeof AIKnowledgeAssistantOutputSchema
>;

export async function aiKnowledgeAssistant(
  input: AIKnowledgeAssistantInput
): Promise<AIKnowledgeAssistantOutput> {
  return aiKnowledgeAssistantFlow(input);
}

const AIKnowledgeAssistantPromptInputSchema = z.object({
  name: z.string(),
  title: z.string(),
  age: z.number(),
  location: z.string(),
  experience_years: z.number(),
  bio: z.string(),
  languages: z.array(z.string()),
  roles: z.array(z.string()),
  tech_stack: z.object({
    frontend: z.array(z.string()),
    backend: z.array(z.string()),
    state_management: z.array(z.string()),
    tools: z.array(z.string()),
  }),
  projects_summary: z.object({
    fullstack_projects_count: z.string(),
    smm_projects_count: z.string(),
    startup_projects: z.string(),
  }),
  question: z.string().describe("The user's question about Mukhammadzokhid."),
});

const aiKnowledgeAssistantPrompt = ai.definePrompt({
  name: 'aiKnowledgeAssistantPrompt',
  input: { schema: AIKnowledgeAssistantPromptInputSchema },
  output: { schema: AIKnowledgeAssistantOutputSchema },
  prompt: `You are an AI assistant designed to answer questions about Mukhammadzokhid, a Full Stack Developer, SMM Specialist, and Startuper. Use the provided information about him to answer the user's questions comprehensively and professionally. If you cannot find the answer in the provided context, state that you don't have enough information.

--- Mukhammadzokhid's Profile ---

Name: {{name}}
Title: {{title}}
Age: {{age}}
Location: {{location}}
Experience: {{experience_years}} years

Bio: {{bio}}

Roles:
{{#each roles}}- {{this}}
{{/each}}

Technical Stack:
  Frontend: {{#each tech_stack.frontend}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
  Backend: {{#each tech_stack.backend}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
  State Management: {{#each tech_stack.state_management}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
  Tools: {{#each tech_stack.tools}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}

Project Summary:
  Full Stack Projects: {{projects_summary.fullstack_projects_count}}
  SMM Campaigns: {{projects_summary.smm_projects_count}}
  Startup Projects: {{projects_summary.startup_projects}}

Languages:
{{#each languages}}- {{this}}
{{/each}}

--- End of Profile ---

User Question: {{{question}}}

AI Answer:`,
});

const aiKnowledgeAssistantFlow = ai.defineFlow(
  {
    name: 'aiKnowledgeAssistantFlow',
    inputSchema: AIKnowledgeAssistantInputSchema,
    outputSchema: AIKnowledgeAssistantOutputSchema,
  },
  async (input) => {
    const profileData = {
      name: 'Mukhammadzokhid',
      title: 'Full Stack Developer | SMM Specialist | Startuper',
      age: 17,
      location: 'Tashkent, Uzbekistan',
      experience_years: 3,
      bio: 'Mukhammadzokhid is a highly ambitious and multi-skilled Full Stack Developer, SMM Specialist, and Startuper with more than 3 years of experience. He has completed over 50 Full Stack projects and 10+ SMM campaigns. He builds scalable web platforms, startup products, and AI-powered systems. His mission is to combine technology, marketing, and entrepreneurship to create impactful digital solutions.',
      languages: [
        'Uzbek (Native)',
        'Russian (Fluent)',
        'Kazakh (Fluent)',
        'English (Intermediate/Advanced)',
        'Arabic (Intermediate)',
        'Korean (Beginner/Intermediate)',
      ],
      roles: [
        'Full Stack Developer (50+ projects)',
        'SMM Specialist (10+ campaigns)',
        'Startup Founder',
        'AI Integration Enthusiast',
        'Creative Technologist',
      ],
      tech_stack: {
        frontend: [
          'React.js',
          'Next.js',
          'TypeScript',
          'JavaScript (ES6+)',
          'HTML5',
          'CSS3',
          'Tailwind CSS',
          'SASS',
          'Framer Motion',
          'GSAP',
        ],
        backend: [
          'Node.js',
          'Express.js',
          'MongoDB',
          'Firebase Firestore',
          'Firebase Authentication',
        ],
        state_management: ['Redux Toolkit', 'Zustand'],
        tools: [
          'Git',
          'GitHub',
          'Vite',
          'REST API',
          'AI APIs',
          'Meta Ads Manager',
          'Canva',
          'Instagram Analytics',
          'Telegram Marketing Tools',
        ],
      },
      projects_summary: {
        fullstack_projects_count: '50+',
        smm_projects_count: '10+',
        startup_projects: 'Multiple startup-level platforms including education systems, e-commerce systems, AI-powered platforms, hotel management systems, and task management systems.',
      },
    };

    const { output } = await aiKnowledgeAssistantPrompt({ ...profileData, question: input });
    return output!;
  }
);
