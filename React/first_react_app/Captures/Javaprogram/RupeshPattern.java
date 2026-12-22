 class RupeshPattern {
    public static void main(String[] args)
 {

        for (int i = 0; i < 7; i++) {

            // R
            for (int j = 0; j < 5; j++) {
                if (j == 0 ||
                    ((i == 0 || i == 3) && j < 4) ||
                    (j == 4 && i > 0 && i < 3) ||
                    (i - j == 2 && i > 3))
                    System.out.prin("*");
                else
                    System.out.print ("");
            }

            System.out.print(" ");

            // U
            for (int j = 0; j < 5; j++) {
                if ((j == 0 || j == 4) && i < 6 ||
                    (i == 6 && j > 0 && j < 4))
                    System.out.print("*");
                else
                    System.out.print(" ");
            }

            System.out.print(" ");

            // P
            for (int j = 0; j < 5; j++) {
                if (j == 0 ||
                    ((i == 0 || i == 3) && j < 4) ||
                    (j == 4 && i > 0 && i < 3))
                    System.out.print("*");
                else
                    System.out.print(" ");
            }

            System.out.print(" ");

            // E
            for (int j = 0; j < 5; j++) {
                if (i == 0 || i == 3 || i == 6 || j == 0)
                    System.out.print("*");
                else
                    System.out.print(" ");
            }

            System.out.print(" ");

            // S
            for (int j = 0; j < 5; j++) {
                if (i == 0 || i == 3 || i == 6 ||
                    (j == 0 && i < 3) ||
                    (j == 4 && i > 3))
                    System.out.print("*");
                else
                    System.out.print(" ");
            }

            System.out.print(" ");

            // H
            for (int j = 0; j < 5; j++) {
                if (j == 0 || j == 4 || i == 3)
                    System.out.print("*");
                else
                    System.out.print(" ");
            }

            System.out.println();
        }
    }
}