import random
 
#This was made in Python 3.8.3
 
anwser = random.randint(1, 100)
guesses = 1
loop = True
print("I'm thinking of a number. Try to guess it!")
 
while loop == True:
    guess = input("Type your guess here:")
    if int(guess) > anwser:
        print("Lower!")
        guesses += 1
    if int(guess) < anwser:
        print("Higher!")
        guesses += 1
    if int(guess) == anwser:
        a = "Congratulations, you guessed right ({})! It took you {} tries."
        print(a.format(anwser, guesses))
        loop = False
