// apiHelpers.js
// Dummy functions to simulate API calls

// Enhance prompt (simulated)
export const enhancePromptAI = async (prompt) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return "High quality cinematic image of " + prompt + ", dramatic lighting, ultra realistic";
};

// Generate image (simulated)
export const generateImageAI = async (prompt) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const seed = Math.floor(Math.random() * 1000);
  return `https://picsum.photos/seed/${seed}/512/512`;
};