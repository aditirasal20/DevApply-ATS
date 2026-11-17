// Visual fixtures only. This separate preview never calls real auth or APIs.
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const auth = `
  const user = { fullName: 'Alex Morgan', firstName: 'Alex', imageUrl: '/src/assets/profile_img_1.png' };
  const getToken = async () => 'visual-fixture';
  export const useAuth = () => ({ getToken, isLoaded: true });
  export const useUser = () => ({ user, isLoaded: true });
  export const useClerk = () => ({ signOut() {}, openUserProfile() {}, openSignIn() {} });
  export const Protect = ({ children }) => children;
  export const UserButton = () => null;
  export const SignIn = () => null;
  export const PricingTable = () => 'Clerk pricing is provided by the live service.';
`;
const api = `
  const activities = [
    { id: 1, feature: 'resume_analyzer', credits_used: 5, created_at: '2026-09-14T09:00:00Z' },
    { id: 2, feature: 'cover_letter', credits_used: 3, created_at: '2026-09-13T09:00:00Z' },
    { id: 3, feature: 'project_bullets', credits_used: 5, created_at: '2026-09-12T09:00:00Z' },
  ];
  export default {
    async get(url) {
      const state = new URLSearchParams(location.search).get('state');
      if (state === 'error') throw new Error('Preview failure');
      const empty = state === 'empty';
      const data = url.includes('/activities') ? (empty ? [] : activities)
        : url.includes('/credits') ? { credits_remaining: empty ? 0 : 87 }
        : url.includes('/subscription') ? { plan_type: 'free' }
        : { totalCreditsUsed: empty ? 0 : 13, featureBreakdown: empty ? [] : [{ feature: 'resume_analyzer', credits_spent: 5 }, { feature: 'cover_letter', credits_spent: 3 }, { feature: 'project_bullets', credits_spent: 5 }], dailyUsage: empty ? [] : [{ date: 'Sep 12', credits_spent: 5 }, { date: 'Sep 13', credits_spent: 3 }, { date: 'Sep 14', credits_spent: 5 }] };
      return { data: { success: true, data } };
    },
    async post(url) {
      if (new URLSearchParams(location.search).get('state') === 'error') throw new Error('Preview failure');
      const data = url.includes('job-fit') ? { score: 82, matchedSkills: ['React', 'Node.js'], missingSkills: ['Observability'], suggestions: ['Describe your production monitoring experience.'] }
        : url.includes('resume/analyze') ? { summary: 'A clear developer profile with opportunities to quantify impact.', strengths: ['Relevant technical skills'], improvements: ['Add measurable outcomes'], missing_keywords: ['Testing'], ats_optimization: ['Use consistent section headings'] }
        : '## Your generated result\\n\\nBuilt a reliable application with **React and Node.js**.\\n\\n- Improved performance with focused profiling.\\n- Collaborated on accessible user interfaces.';
      return { data: { success: true, data, message: 'Preview action completed' } };
    }
  };
`;
const server = await createServer({
  configFile: false,
  cacheDir: 'node_modules/.vite-ui-review',
  optimizeDeps: { exclude: ['@clerk/clerk-react', 'axios'] },
  plugins: [
    {
      name: 'isolated-ui-fixtures',
      enforce: 'pre',
      resolveId(id) { if (id === '@clerk/clerk-react' || id === 'axios') return '\0fixture:' + id; },
      load(id) { if (id === '\0fixture:@clerk/clerk-react') return auth; if (id === '\0fixture:axios') return api; },
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (!req.url.split('?')[0].includes('.') && !req.url.startsWith('/@')) {
            res.setHeader('Content-Type', 'text/html');
            res.end(await server.transformIndexHtml(req.url, '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>DevApply UI fixtures</title></head><body><div id="root"></div><script type="module" src="/scripts/preview-entry.jsx"></script></body></html>'));
          } else next();
        });
      },
    }, react({ jsxRuntime: 'automatic' }), tailwindcss(),
  ],
  server: { host: '127.0.0.1', port: 5174, strictPort: true },
});
await server.listen();
server.printUrls();
