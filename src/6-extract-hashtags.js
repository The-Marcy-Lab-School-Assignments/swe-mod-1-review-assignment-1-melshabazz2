const extractHashtags = (post) => {
  // Your code here
  const extractedHashtags = []

  const words = post.split(" ")

  for (let i = 0; i < words.length; i++) {
    const currentWord = words[i]
    if (currentWord.length > 0 && currentWord.startsWith("#")) {
      let tagOnly = ""
      for (let j = 0; j < currentWord.length; j++) {
        const character = currentWord[j]
        if (
          (character >= 'a' && character <= 'z') ||
          (character >= 'A' && character <= 'Z') ||
          (character >= '0' && character <= '9') ||
          (character === '#')
        ) {
          tagOnly += character;
        } else {
          break;
        }
      }
      if (tagOnly.length > 1) {
        extractedHashtags.push(tagOnly)
      }
    }
  }
  return extractedHashtags
}

console.log(extractHashtags("Love this #coding bootcamp! #javascript #WebDev"));
// ["#coding", "#javascript", "#WebDev"]

console.log(extractHashtags("No hashtags here"));
// []

console.log(extractHashtags("#First word #last-word and #middle123 word"));
// ["#First", "#last-word", "#middle123"]
