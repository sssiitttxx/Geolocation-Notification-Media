import parseCoordinates from "./CoordParser";

describe('Тестирование парсера координат', () => {
  test('Должен работать с пробелом: 51.50851, -0.12572', () => {
    const result = parseCoordinates('51.50851, -0.12572');
    expect(result).toEqual({ latitude: 51.50851, longitude: -0.12572});
  });

  // ✅ ИСПРАВЛЕНО: убрали пробел в строке
  test('Должен работать без пробела: 51.50851,-0.12572', () => {
    const result = parseCoordinates('51.50851,-0.12572'); 
    expect(result).toEqual({ latitude: 51.50851, longitude: -0.12572});
  });

  test('Должен работать с квадратными скобками: [51.50851, -0.12572]', () => {
    const result = parseCoordinates('[51.50851, -0.12572]');
    expect(result).toEqual({ latitude: 51.50851, longitude: -0.12572});
  });

  // ✅ ИСПРАВЛЕНО: передаем строку без запятой, чтобы вызвать ошибку
  test('Должен выбрасывать ошибку при неверном формате', () => {
    expect(() => parseCoordinates('51.50851 -0.12572')).toThrow(); 
  });

  test('Должен выбрасывать ошибку, если введены буквы', () => {
    expect(() => parseCoordinates('ширина, долгота')).toThrow();
  });
});