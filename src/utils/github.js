/**
 * GitHub API utilities for fetching and categorizing repositories
 */

const GITHUB_USERNAME = 'shawnlasrado20';
const GITHUB_API_BASE = 'https://api.github.com';

/**
 * Fetch all public repositories for a user
 */
export async function fetchUserRepos(username = GITHUB_USERNAME) {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/users/${username}/repos?sort=updated&per_page=100`);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }
    const repos = await response.json();
    return repos.filter(repo => !repo.fork && !repo.archived);
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
    return [];
  }
}

/**
 * Fetch README content for a repository
 */
export async function fetchRepoReadme(owner, repo) {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/repos/${owner}/${repo}/readme`);
    if (!response.ok) {
      return null;
    }
    const data = await response.json();
    const content = atob(data.content);
    return content;
  } catch (error) {
    return null;
  }
}

/**
 * Categorize repository based on name, description, and README
 */
export function categorizeRepo(repo, readme = '') {
  const name = repo.name.toLowerCase();
  const description = (repo.description || '').toLowerCase();
  const topics = (repo.topics || []).map(t => t.toLowerCase());
  const fullText = `${name} ${description} ${topics.join(' ')} ${readme.toLowerCase()}`;

  // GenAI / ML / AI Systems keywords
  const genAIKeywords = [
    'llm', 'langchain', 'langgraph', 'openai', 'gpt', 'claude', 'anthropic',
    'ai', 'ml', 'machine learning', 'deep learning', 'neural', 'model',
    'agent', 'agentic', 'automation', 'vector', 'embedding', 'rag',
    'prompt', 'fine-tune', 'transformer', 'nlp', 'generative'
  ];

  // AI Product keywords
  const aiProductKeywords = [
    'product', 'app', 'application', 'swipify', 'saas', 'platform'
  ];

  // Web/Engineering keywords
  const webKeywords = [
    'website', 'web', 'frontend', 'react', 'vue', 'angular', 'portfolio',
    'landing', 'ui', 'ux', 'design'
  ];

  const hasGenAI = genAIKeywords.some(keyword => fullText.includes(keyword));
  const hasAIProduct = aiProductKeywords.some(keyword => fullText.includes(keyword)) && hasGenAI;
  const hasWeb = webKeywords.some(keyword => fullText.includes(keyword));

  if (hasGenAI && hasAIProduct) {
    return 'ai-products';
  } else if (hasGenAI) {
    return 'genai-ml';
  } else if (hasWeb) {
    return 'web-engineering';
  }

  return 'other';
}

/**
 * Process repositories with categorization
 */
export async function processRepos(repos) {
  const processed = await Promise.all(
    repos.map(async (repo) => {
      const readme = await fetchRepoReadme(repo.owner.login, repo.name);
      const category = categorizeRepo(repo, readme || '');
      
      return {
        id: repo.id,
        name: repo.name,
        description: repo.description || '',
        url: repo.html_url,
        homepage: repo.homepage,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
        topics: repo.topics || [],
        category,
        readme: readme || '',
      };
    })
  );

  return {
    genaiMl: processed.filter(p => p.category === 'genai-ml'),
    aiProducts: processed.filter(p => p.category === 'ai-products'),
    webEngineering: processed.filter(p => p.category === 'web-engineering'),
    other: processed.filter(p => p.category === 'other'),
  };
}
