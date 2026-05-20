const getSentenceCount = (text: string) => {
  const cleaned = text.trim();

  if (cleaned === "") return 0;

  const sentences = cleaned.split(/[.!?](?:\s+|$)/);

  return sentences.filter((s) => s.length > 0).length;
};

export default getSentenceCount;
