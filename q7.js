function formatName(firstName, lastName) {
  firstName = firstName.trim();
  lastName = lastName.trim();

  firstName =
    firstName.charAt(0).toUpperCase() +
    firstName.slice(1).toLowerCase();

  lastName = lastName.toUpperCase();

  return lastName + ", " + firstName;
}

console.log(formatName("  esther  ", "  ogbu  "));