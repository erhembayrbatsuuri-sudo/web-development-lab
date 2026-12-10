#include <iostream>
using namespace std;

int niilber(int n)
{
    if(n == 1)
        return 1;
    else
        return n + niilber(n - 1);
}

int main()
{
    int n;

    cout << "N = ";
    cin >> n;

    cout << "Niilber = " << niilber(n);

    return 0;
}
