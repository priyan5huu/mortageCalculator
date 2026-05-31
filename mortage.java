import java.util.Scanner;
import java.text.NumberFormat;

public class mortage {
    public static void main(String[] args) {
        final byte MONTHS_IN_A_YEAR = 12;
        final byte PERCENT = 100 ;

        Scanner scanner = new Scanner(System.in);

        System.out.print("Pricipal : ");
        int principal = scanner.nextInt();

        System.out.print("Annual Intrest Rate : ");
         float annualIntrest = scanner.nextFloat();
         float monthlyIntrest = annualIntrest / PERCENT / MONTHS_IN_A_YEAR ;

         System.out.print("Period Years : ");
         int years = scanner.nextInt()  ;
         int numberOfPayments = years * MONTHS_IN_A_YEAR;

         double mortage = principal * (monthlyIntrest * Math.pow(1 + monthlyIntrest, numberOfPayments)) / (Math.pow(1 + monthlyIntrest, numberOfPayments) -1);
                        
        String mortageFormatted = NumberFormat.getCurrencyInstance().format(mortage);
        System.out.println("Mortage : " + mortageFormatted);
    }
    
}
