const getWordCount = (text: string) => {
  const cleaned = text.trim();

  if (cleaned === "") return 0;

  return cleaned.split(/\s+/).length;
};

export default getWordCount;
