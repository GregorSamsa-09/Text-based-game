# A simple text game
print("WELCOME TO THE LOCKED ROOM GAME!")

choice = input("Press [1] to continue, [2] to exit: ")

if choice == "1":

    print("\nWelcome to the Locked Room!")
    print("Dostoskey is trapped inside room 17.")
    print("Your mission is to help him escape!")

    print("\nInside the room, you find:")
    print("1. A red carpet")
    print("2. A wooden table")
    print("3. A mug")
    print("4. A photo frame")
    print("5. A safe")

    # Investigation loop

    while True:

        print("\nWhat do you want to investigate?")
        print("[1] Check the red carpet")
        print("[2] Check the wooden table")
        print("[3] Inspect the mug")
        print("[4] Inspect the photo frame")
        print("[5] Open the safe")
        print("[0] Exit game")

        NO = input("\nEnter your choice: ")

        if NO == "1":
            print("\nWoah! You found a code behind the red carpet!")
            print("The code is 12")

        elif NO == "2":
            print("\nWoah! You found something inside the wooden table!")
            print("The code is 23")

        elif NO == "3":
            print("\nYou found a mysterious code on the mug!")
            print("The code is 45")

        elif NO == "4":
            print("\nYou found a code behind the photo frame!")
            print("The code is 67")

        elif NO == "5":
            Code = input("Enter the 10 digit code in ascending order:")
            if Code == "1217234567":
                    print("Nice! you have opened the safe!")
                    print("Dostoskey escaped the room!")

                    break
            else:
                    print("\nHmm...incorrect code:/ try again!")
                    print("Room no.17 is itself a code!")

        elif NO == "0":
            print("Thanks for playing!")
            break

        else:
            print("Invalid choice! Try again.")

elif choice == "2":
    print("Thanks for visiting!")

else:
    print("Invalid input! Restart the game.")
