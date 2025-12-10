const uniqueNames = (names) => {
    const distinctNames = {}
    const distinctList = []
    for (let i = 0; i < names.length; i++) {
        const currentName = names[i]

        const lowerCaseNames = currentName.toLowerCase()

        if (!(lowerCaseNames in distinctNames)) {
            distinctNames[lowerCaseNames] = true

            distinctList.push(currentName)
        }
    }
    return distinctList
}

console.log(uniqueNames(["Maya", "Carlos", "maya", "sarah", "CARLOS"]));
// ["Maya", "Carlos", "sarah"]

console.log(uniqueNames(["ALEX", "Alex", "alex", "AlEx"]));
// ["ALEX"]