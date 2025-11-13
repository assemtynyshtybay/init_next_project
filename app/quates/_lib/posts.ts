import axios from "axios";

export const getQuates = async (): Promise<Post[]> => {
  const data = await axios.get(
    "https://quotesondesign.com/wp-json/wp/v2/posts"
  );
  return data.data;
};
