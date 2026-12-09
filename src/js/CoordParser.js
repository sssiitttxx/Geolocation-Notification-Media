export default function parseCoordinates(inputString) {
  let cleanString = inputString.replace(/[\[\]]/g, '');
  const parts = cleanString.split(',');
  if(parts.length !== 2) {
    throw new Error('Неверный форматю Введите координаты через запятую.');
  }

  const latitude = parseFloat(parts[0].trim());
  const longitude = parseFloat(parts[1].trim());

  if (isNaN(latitude) || isNaN(longitude)) {
    throw new Error('Координаты должны быть числами.');
  }

  return{ latitude, longitude };
}