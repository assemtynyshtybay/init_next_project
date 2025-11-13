import React from "react";

const parseHtmlContent = (html: string) => {
  // Remove paragraph tags and get clean text
  const cleanText = html
    .replace(/<p>/g, "")
    .replace(/<\/p>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .trim();

  return cleanText;
};

const Post = ({ post }: any) => {
  return <div>{parseHtmlContent(post?.content?.rendered)}</div>;
};

export default Post;
