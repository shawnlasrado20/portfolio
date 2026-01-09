/**
 * Utilities for curating and formatting projects
 */

/**
 * Convert GitHub repo names to human-readable project names
 */
export function humanizeProjectName(repoName) {
  // Remove common prefixes/suffixes
  let name = repoName
    .replace(/^[a-z]+-/, '') // Remove prefix like "my-"
    .replace(/-/g, ' ') // Replace hyphens with spaces
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return name;
}

/**
 * Enhance project with curated information
 */
export function enhanceProject(project) {
  return {
    ...project,
    displayName: humanizeProjectName(project.name),
    // Extract problem/approach from README if available
    problem: extractProblem(project.readme),
    approach: extractApproach(project.readme),
    outcome: extractOutcome(project.readme),
  };
}

/**
 * Extract problem statement from README
 */
function extractProblem(readme) {
  if (!readme) return null;
  
  // Look for common problem indicators
  const problemPatterns = [
    /##\s*Problem[:\s]*\n\n(.*?)(?=\n##|\n\n##|$)/is,
    /##\s*Challenge[:\s]*\n\n(.*?)(?=\n##|\n\n##|$)/is,
    /problem[:\s]*\n\n(.*?)(?=\n\n|$)/is,
  ];

  for (const pattern of problemPatterns) {
    const match = readme.match(pattern);
    if (match && match[1]) {
      return match[1].trim().substring(0, 200);
    }
  }

  return null;
}

/**
 * Extract approach/methodology from README
 */
function extractApproach(readme) {
  if (!readme) return null;
  
  const approachPatterns = [
    /##\s*Approach[:\s]*\n\n(.*?)(?=\n##|\n\n##|$)/is,
    /##\s*Solution[:\s]*\n\n(.*?)(?=\n##|\n\n##|$)/is,
    /##\s*Methodology[:\s]*\n\n(.*?)(?=\n##|\n\n##|$)/is,
    /approach[:\s]*\n\n(.*?)(?=\n\n|$)/is,
  ];

  for (const pattern of approachPatterns) {
    const match = readme.match(pattern);
    if (match && match[1]) {
      return match[1].trim().substring(0, 200);
    }
  }

  return null;
}

/**
 * Extract outcome/result from README
 */
function extractOutcome(readme) {
  if (!readme) return null;
  
  const outcomePatterns = [
    /##\s*Result[:\s]*\n\n(.*?)(?=\n##|\n\n##|$)/is,
    /##\s*Outcome[:\s]*\n\n(.*?)(?=\n##|\n\n##|$)/is,
    /##\s*Conclusion[:\s]*\n\n(.*?)(?=\n##|\n\n##|$)/is,
  ];

  for (const pattern of outcomePatterns) {
    const match = readme.match(pattern);
    if (match && match[1]) {
      return match[1].trim().substring(0, 200);
    }
  }

  return null;
}

/**
 * Filter out unwanted projects
 */
const EXCLUDED_PROJECTS = [
  'Genre Classifier',
  'Genre_Classifier',
  'genre-classifier',
  'Amazon_Delivery_Time_Prediction_ML',
  'amazon-delivery-time-prediction-ml',
  'Integrated_Retail_Analytics_ML',
  'integrated-retail-analytics-ml',
  'FoodManagement_ML',
  'food-management-ml',
  'Fish_Classifier_ML',
  'fish-classifier-ml',
  'Shopper_Spectrum_ML',
  'shopper-spectrum-ml',
  'Zomato_Data_ML',
  'zomato-data-ml',
];

/**
 * Check if project should be excluded
 */
export function shouldExcludeProject(project) {
  const name = project.name.toLowerCase();
  const displayName = (project.displayName || project.name).toLowerCase();
  
  return EXCLUDED_PROJECTS.some(excluded => 
    name.includes(excluded.toLowerCase()) || 
    displayName.includes(excluded.toLowerCase())
  );
}

/**
 * Check if project has meaningful content
 */
export function hasValidDescription(project) {
  const desc = project.description || '';
  // Filter out projects with no description or generic placeholder text
  const invalidPatterns = [
    'project details coming soon',
    'coming soon',
    'details coming soon',
    'tbd',
    'to be determined'
  ];
  
  const hasValidDesc = desc.length > 20 && 
    !invalidPatterns.some(pattern => desc.toLowerCase().includes(pattern));
  
  return hasValidDesc;
}

/**
 * Curate projects - limit to top 3-4 GenAI projects and filter excluded ones
 */
export function curateGenAIProjects(projects) {
  // Filter out excluded projects and projects without valid descriptions
  const filtered = projects.filter(p => 
    !shouldExcludeProject(p) && hasValidDescription(p)
  );
  
  // Sort by relevance (could use stars, recency, or other signals)
  const sorted = [...filtered].sort((a, b) => {
    // Prioritize projects with better descriptions/READMEs
    const aScore = (a.description?.length || 0) + (a.readme?.length || 0);
    const bScore = (b.description?.length || 0) + (b.readme?.length || 0);
    return bScore - aScore;
  });

  // Return top 3-4 projects
  return sorted.slice(0, 4);
}
