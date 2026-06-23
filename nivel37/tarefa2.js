function areFloatsEqual(num1, num2) {
    const epsilon = 0.00001;
    return Math.abs(num1 - num2) < epsilon;
}