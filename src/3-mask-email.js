const maskEmail = (email) => {

    const trimmedEmail = email.trim()

    const atIndex = trimmedEmail.indexOf('@')

    if (atIndex === -1 || atIndex <= 2) {
        return trimmedEmail
    }

    const firstChar = trimmedEmail[0]

    const domainPart = trimmedEmail.substring(atIndex)

    const maskedEmail = firstChar + "***" + domainPart

    return maskedEmail
}

console.log(maskEmail("maya.rodriguez@example.com"));
// "m***@example.com"

console.log(maskEmail("  abc@example.com"));
// "a***@example.com"

console.log(maskEmail("j@example.com"));
// "j@example.com" (too short to mask)
