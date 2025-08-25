#include <stdio.h>
#include <math.h>

// ======== Calculator Functions ========

void showMenu() {
    printf("\n===== Simple Calculator =====\n");
    printf("1) Add(+)\n");
    printf("2) Subtract(-)\n");
    printf("3) Multiply(*)\n");
    printf("4) Divide(/)\n");
    printf("5) Modulo(%%)\n");
    printf("6) Power(**)\n");
    printf("7) Exit\n");
    printf("Enter your choice: ");
}

void getNumbers(double *num1, double *num2) {
    printf("Enter first number: ");
    scanf("%lf", num1);
    printf("Enter second number: ");
    scanf("%lf", num2);
}

double add(double a, double b) {
    return a + b;
}

double subtract(double a, double b) {
    return a - b;
}

double multiply(double a, double b) {
    return a * b;
}

int modulo(int a, int b) {
    return a % b;
}

double power(double a, double b) {
    return pow(a, b);
}

void performOperation(int choice) {
    double num1, num2, result;

    if (choice >=1 && choice <=6) {
        getNumbers(&num1, &num2);
    }

    switch(choice) {
        case 1:
            result = add(num1, num2);
            printf("Result: %.2lf + %.2lf = %.2lf\n", num1, num2, result);
            break;
        case 2:
            result = subtract(num1, num2);
            printf("Result: %.2lf - %.2lf = %.2lf\n", num1, num2, result);
            break;
        case 3:
            result = multiply(num1, num2);
            printf("Result: %.2lf * %.2lf = %.2lf\n", num1, num2, result);
            break;
        case 4:
            if (num2 == 0) {
                printf("Error: Division by 0 is not allowed.\n");
            } else {
                result = num1 / num2;
                printf("Result: %.2lf / %.2lf = %.2lf\n", num1, num2, result);
            }
            break;
        case 5:
            if ((int)num2 == 0) {
                printf("Error: Modulo by 0 is not allowed.\n");
            } else {
                int modResult = modulo((int)num1, (int)num2);
                printf("Result: %d %% %d = %d\n", (int)num1, (int)num2, modResult);
            }
            break;
        case 6:
            result = power(num1, num2);
            printf("Result: %.2lf ** %.2lf = %.2lf\n", num1, num2, result);
            break;
        default:
            printf("Invalid choice. Please select a valid option.\n");
    }
}

// ======== Array Functions ========

void inputArray(int *p, int size) {
    for (int i = 0; i < size; i++) {
        printf("a[%d]: ", i);
        scanf("%d", p + i);
    }
}

void printEvenOdd(int *p, int size) {
    for (int i = 0; i < size; i++) {
        printf("*(p+%d) = %d", i, *(p + i));
        if (*(p + i) % 2 == 0)
            printf(" -> Even\n");
        else
            printf(" -> Odd\n");
    }
}

void sortArray(int *p, int size) {
    for (int i = 0; i < size - 1; i++) {
        for (int j = 0; j < size - 1 - i; j++) {
            if (*(p + j) > *(p + j + 1)) {
                int temp = *(p + j);
                *(p + j) = *(p + j + 1);
                *(p + j + 1) = temp;
            }
        }
    }
}

void printArray(int *p, int size) {
    printf("[");
    for (int i = 0; i < size; i++) {
        printf("%d", *(p + i));
        if (i < size - 1)
            printf(", ");
    }
    printf("]\n");
}

// ======== Main Program ========

int main() {
    // Part 1: Calculator
    int choice;
    while (1) {
        showMenu();
        scanf("%d", &choice);

        if (choice == 7) {
            printf("Exiting Calculator...\n");
            break;
        }
        performOperation(choice);
    }

    // Part 2: Array operations
    int size = 5;
    int a[5];
    int *p = a;

    printf("\n=== Array: Even/Odd & Sort (using pointer) ===\n");
    printf("Enter 5 integer numbers:\n");

    inputArray(p, size);

    printf("\nPointer traversal (p = &a[0]):\n");
    printEvenOdd(p, size);

    sortArray(p, size);

    printf("\nSorted numbers in ascending order:\n");
    printArray(p, size);

    return 0;
}
