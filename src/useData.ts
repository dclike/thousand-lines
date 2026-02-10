import wordBank from "./wordBank.json";
const generateRandomString = (numWords: number) => {
  if (numWords <= 0) return "";

  const selectedWords: string[] = [];
  for (let i = 0; i < numWords; i++) {
    const randomIndex = Math.floor(Math.random() * wordBank.length);
    selectedWords.push(wordBank[randomIndex]);
  }

  let result = selectedWords.join(" ");

  result = result.charAt(0).toUpperCase() + result.slice(1);

  return result;
};

const ROWS_NUMBER = 1000;

const rows = Array(ROWS_NUMBER)
  .fill(null)
  .map((_, idx) => ({
    id: idx,
    title: generateRandomString(2),
    slug: generateRandomString(1),
    description: generateRandomString(5),
  }));

export const useData = (search?: string) => {
  if (!search) return rows;
  else
    return rows.filter(
      (i) =>
        i.title.indexOf(search) > -1 ||
        i.slug.indexOf(search) > -1 ||
        i.description.indexOf(search) > -1 ||
        Number(search) === i.id,
    );
};
