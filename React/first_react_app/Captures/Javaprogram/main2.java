public class Main2{

    public static boolean FirstLast6() {
      
        int[] nums = {1, 2, 6};

        if (nums[0] == 6  ||   nums[nums.length - 1] == 6) 
        {
            return true;
        }

        return false;
    }

    public static void main(String[] args) 
   { 
      FirstLast6();
  }
}