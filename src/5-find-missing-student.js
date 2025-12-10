const findMissingStudent = (yesterday, today) => {
  const todayAttendance = {}

  for (let i = 0; i < today.length; i++) {
    const name = today[i]
    todayAttendance[name] = true
  }
  for (let i = 0; i < today.length; i++) {
    const studentName = yesterday[i]
    if (!(studentName in todayAttendance)) {
      return studentName
    }
  }
  return ""

}

console.log(findMissingStudent(
  ["Maya", "Reuben", "Sarah", "James"],
  ["Maya", "Sarah", "James"]
));
// "Reuben"

console.log(findMissingStudent(
  ["Alex", "Jordan"],
  ["Jordan", "Alex"]
));
// "" (no one missing)
