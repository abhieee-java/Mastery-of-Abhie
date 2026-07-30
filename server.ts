import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API 1: Fetch Public GitHub Data
  app.get('/api/github-user/:username', async (req, res) => {
    try {
      const username = req.params.username;
      if (!username) {
        return res.status(400).json({ error: 'Username is required' });
      }

      // Fetch profile
      const userRes = await fetch(`https://api.github.com/users/${username}`, {
        headers: { 'User-Agent': 'GitHub-Profile-Architect' }
      });

      if (!userRes.ok) {
        return res.status(userRes.status).json({ error: 'GitHub user not found' });
      }

      const userData = await userRes.json();

      // If user is abhieee-java, pre-populate extracted portfolio projects from https://mayy-kohl.vercel.app
      if (username.toLowerCase() === 'abhieee-java') {
        const abhieProjects = [
          {
            id: '1',
            name: 'AI Pose Coach',
            description: 'AI-powered computer vision posture & movement coach with pose estimation and real-time rep counting.',
            techStack: ['React', 'TypeScript', 'Computer Vision', 'OpenCV'],
            repoUrl: 'https://github.com/abhieee-java/AI-Pose-Coach',
            demoUrl: 'https://ai-pose-coach-sepia.vercel.app/'
          },
          {
            id: '2',
            name: 'FRIDAY AI',
            description: 'Real-time Gemini Flash Live voice assistant with WebSockets and low latency natural conversation.',
            techStack: ['Gemini API', 'WebSockets', 'Node.js', 'React'],
            repoUrl: 'https://github.com/abhieee-java/FRIDAY',
            demoUrl: 'https://abhie-ai.ai.studio/'
          },
          {
            id: '3',
            name: 'Florium',
            description: 'Luxury botanical experience and floral e-commerce platform built with React, Vite, and Framer Motion.',
            techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
            repoUrl: 'https://github.com/abhieee-java/Florium',
            demoUrl: 'https://florium.netlify.app/'
          },
          {
            id: '4',
            name: 'Abhie AI',
            description: 'Conversational AI companion for intelligent assistance, code analysis, and automated workflows.',
            techStack: ['React', 'TypeScript', 'Python', 'FastAPI', 'Gemini API'],
            repoUrl: 'https://github.com/abhieee-java/Abhie-AI',
            demoUrl: 'https://abhie-ai-520214604014.asia-south1.run.app/'
          },
          {
            id: '5',
            name: 'Luxe Dine',
            description: 'Premium high-end restaurant dining and interactive table reservation application with live scheduling.',
            techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
            repoUrl: 'https://github.com/abhieee-java/Luxe-Dine',
            demoUrl: 'https://luxe-dine-one.vercel.app/'
          },
          {
            id: '6',
            name: 'DineTech AI',
            description: 'AI-powered restaurant ordering assistant using NLP for personalized dining selections.',
            techStack: ['React', 'Python', 'NLP', 'FastAPI'],
            repoUrl: 'https://github.com/abhieee-java/DineTech-AI',
            demoUrl: 'https://dinetech-ai-murex.vercel.app/'
          },
          {
            id: '7',
            name: 'MayChess',
            description: 'Real-time online chess platform with full moves validation, WebSocket game boards, and analysis tools.',
            techStack: ['React', 'WebSockets', 'HTML5', 'AI Engine'],
            repoUrl: 'https://github.com/abhieee-java/Chesss',
            demoUrl: 'https://maychess.netlify.app/'
          },
          {
            id: '8',
            name: 'MayCompiler',
            description: 'Web-based code editor and real-time execution compiler supporting quick script execution and terminal logs.',
            techStack: ['React', 'Node.js', 'Express', 'Monaco Editor'],
            repoUrl: 'https://github.com/abhieee-java/MayCompiler',
            demoUrl: 'https://maycompiler.netlify.app/'
          },
          {
            id: '9',
            name: 'Heritage Kitchen GHY',
            description: 'Modern animated restaurant showcase celebrating Guwahati culinary culture with recipe engines.',
            techStack: ['React', 'Tailwind CSS', 'Vite'],
            repoUrl: 'https://github.com/abhieee-java/Heritage-Kitchen',
            demoUrl: 'https://heritagekitchenghy.netlify.app/'
          }
        ];

        return res.json({
          username: userData.login,
          name: 'Developer Abhie',
          bio: 'Developer Abhie is a full-stack web developer, AI specialist, and software engineer building high-speed web applications, custom AI models, Python scripts, automated scrapers, and robotics integrations.',
          location: userData.location || 'Guwahati, India',
          publicRepos: userData.public_repos,
          followers: userData.followers,
          projects: abhieProjects
        });
      }

      // Fetch repos for other users
      const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
        headers: { 'User-Agent': 'GitHub-Profile-Architect' }
      });

      let reposData = [];
      if (reposRes.ok) {
        reposData = await reposRes.json();
      }

      const extractedProjects = reposData
        .filter((repo: any) => !repo.fork)
        .slice(0, 4)
        .map((repo: any) => ({
          id: String(repo.id),
          name: repo.name,
          description: repo.description || 'Open source software project built with precision.',
          techStack: repo.language ? [repo.language] : ['TypeScript'],
          repoUrl: repo.html_url,
          demoUrl: repo.homepage || ''
        }));

      return res.json({
        username: userData.login,
        name: userData.name || userData.login,
        bio: userData.bio || 'Passionate software engineer building resilient modern systems.',
        location: userData.location || '',
        publicRepos: userData.public_repos,
        followers: userData.followers,
        projects: extractedProjects
      });
    } catch (err: any) {
      console.error('Error fetching GitHub user:', err);
      return res.status(500).json({ error: 'Failed to fetch GitHub profile data' });
    }
  });

  // API 2: AI Enhance Profile via Gemini
  app.post('/api/ai-enhance', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({ error: 'GEMINI_API_KEY is not configured in secrets.' });
      }

      const { prompt, currentProfile } = req.body;
      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `You are an elite GitHub Profile Architect. Your task is to polish a user's GitHub profile parameters into a high-impact, futuristic engineer persona. Respond ONLY with valid JSON with keys:
{
  "displayName": string,
  "taglines": string[] (3-4 lines for typing SVG),
  "philosophy": string (2-3 punchy sentences),
  "coreDomains": [ { "emoji": string, "label": string } ] (exactly 3 domains),
  "suggestedSkills": string[] (ids like react, ts, python, docker, aws, postgres, nodejs, tailwind, etc)
}`;

      const userContent = `User Prompt: ${prompt || 'Enhance my profile for a senior software engineer role'}\n\nCurrent Info:\nName: ${currentProfile?.displayName || ''}\nBio: ${currentProfile?.philosophy || ''}\nLocation: ${currentProfile?.location || ''}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `${systemInstruction}\n\n${userContent}`
      });

      const responseText = response.text || '';
      // Parse JSON safely
      const cleanedJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsedData = JSON.parse(cleanedJson);

      return res.json({ success: true, enhanced: parsedData });
    } catch (err: any) {
      console.error('Error in AI enhance:', err);
      return res.status(500).json({ error: err.message || 'AI Enhancement failed' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GitHub Profile Architect Server running on http://localhost:${PORT}`);
  });
}

startServer();
