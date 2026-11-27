import type { Question, Section } from '@/types';

const aptitude: Question[] = [
  {
    id: 1,
    type: 'single',
    prompt: 'Select an option',
    text: 'If 20% of a = b, then b% of 20 is the same as:',
    options: [
      { id: 'a', text: '4% of a' },
      { id: 'b', text: '5% of a' },
      { id: 'c', text: '20% of a' },
      { id: 'd', text: 'None of these' }
    ]
  },
  {
    id: 2,
    type: 'single',
    prompt: 'Select an option',
    text: 'A train 120 meters long is running with a speed of 60 km/hr. In what time will it pass a boy who is running at 6 km/hr in the direction opposite to that in which the train is going?',
    options: [
      { id: 'a', text: '6.54 sec' },
      { id: 'b', text: '44.32 sec' },
      { id: 'c', text: '55 sec' },
      { id: 'd', text: '30 sec' }
    ]
  },
  {
    id: 3,
    type: 'single',
    prompt: 'Select an option',
    text: 'The sum of ages of 5 children born at the intervals of 3 years each is 50 years. What is the age of the youngest child?',
    options: [
      { id: 'a', text: '4 years' },
      { id: 'b', text: '8 years' },
      { id: 'c', text: '10 years' },
      { id: 'd', text: 'None of these' }
    ]
  },
  {
    id: 4,
    type: 'single',
    prompt: 'Select an option',
    text: 'Two numbers are respectively 20% and 50% more than a third number. The ratio of the two numbers is:',
    options: [
      { id: 'a', text: '2:5' },
      { id: 'b', text: '3:5' },
      { id: 'c', text: '4:5' },
      { id: 'd', text: '6:7' }
    ]
  },
  {
    id: 5,
    type: 'single',
    prompt: 'Select an option',
    text: 'A fruit seller had some apples. He sells 40% apples and still has 420 apples. Originally, he had:',
    options: [
      { id: 'a', text: '588 apples' },
      { id: 'b', text: '600 apples' },
      { id: 'c', text: '672 apples' },
      { id: 'd', text: '700 apples' }
    ]
  },
  {
    id: 6,
    type: 'single',
    prompt: 'Select an option',
    text: "What percentage of numbers from 1 to 70 have 1 or 9 in the unit's digit?",
    options: [
      { id: 'a', text: '1' },
      { id: 'b', text: '14' },
      { id: 'c', text: '20' },
      { id: 'd', text: '21' }
    ]
  },
  {
    id: 7,
    type: 'single',
    prompt: 'Select an option',
    text: 'If A = x% of y and B = y% of x, then which of the following is true?',
    options: [
      { id: 'a', text: 'A is smaller than B.' },
      { id: 'b', text: 'A is greater than B' },
      { id: 'c', text: 'Relationship between A and B cannot be determined.' },
      { id: 'd', text: 'None of these (A equals B)' }
    ]
  },
  {
    id: 8,
    type: 'single',
    prompt: 'Select an option',
    text: 'In a certain store, the profit is 320% of the cost. If the cost increases by 25% but the selling price remains constant, approximately what percentage of the selling price is the profit?',
    options: [
      { id: 'a', text: '30%' },
      { id: 'b', text: '70%' },
      { id: 'c', text: '100%' },
      { id: 'd', text: '250%' }
    ]
  },
  {
    id: 9,
    type: 'single',
    prompt: 'Select an option',
    text: 'Which one of the following is not a prime number?',
    options: [
      { id: 'a', text: '31' },
      { id: 'b', text: '61' },
      { id: 'c', text: '71' },
      { id: 'd', text: '91' }
    ]
  },
  {
    id: 10,
    type: 'single',
    prompt: 'Select an option',
    text: 'The sum of first five prime numbers is:',
    options: [
      { id: 'a', text: '11' },
      { id: 'b', text: '18' },
      { id: 'c', text: '26' },
      { id: 'd', text: '28' }
    ]
  },
  {
    id: 11,
    type: 'single',
    prompt: 'Select an option',
    text: '3 pumps, working 8 hours a day, can empty a tank in 2 days. How many hours a day must 4 pumps work to empty the tank in 1 day?',
    options: [
      { id: 'a', text: '9' },
      { id: 'b', text: '10' },
      { id: 'c', text: '11' },
      { id: 'd', text: '12' }
    ]
  },
  {
    id: 12,
    type: 'single',
    prompt: 'Select an option',
    text: 'A line which cuts a pair of parallel lines is called:',
    options: [
      { id: 'a', text: 'tangent' },
      { id: 'b', text: 'chord' },
      { id: 'c', text: 'traversal' },
      { id: 'd', text: 'secant' }
    ]
  },
  {
    id: 13,
    type: 'single',
    prompt: 'Select an option',
    text: 'If a quarter kg of potato costs 60 paise, how many paise will 200 gm cost?',
    options: [
      { id: 'a', text: '48 paise' },
      { id: 'b', text: '54 paise' },
      { id: 'c', text: '56 paise' },
      { id: 'd', text: '72 paise' }
    ]
  },
  {
    id: 14,
    type: 'single',
    prompt: 'Select an option',
    text: 'An angle whose value is ____, is called a complete angle.',
    options: [
      { id: 'a', text: '180°' },
      { id: 'b', text: '240°' },
      { id: 'c', text: '360°' },
      { id: 'd', text: 'None of the above' }
    ]
  },
  {
    id: 15,
    type: 'single',
    prompt: 'Select an option',
    text: 'If 5 men can build a wall in 12 days, how many men can build it in 10 days?',
    options: [
      { id: 'a', text: '4' },
      { id: 'b', text: '6' },
      { id: 'c', text: '7' },
      { id: 'd', text: '8' }
    ]
  }
];

const english: Question[] = [
  {
    id: 16,
    type: 'single',
    prompt: 'Select an option',
    text: 'Choose the correct synonym for "Abundant":',
    options: [
      { id: 'a', text: 'Plentiful' },
      { id: 'b', text: 'Scarce' },
      { id: 'c', text: 'Empty' },
      { id: 'd', text: 'Rare' }
    ]
  },
  {
    id: 17,
    type: 'single',
    prompt: 'Select an option',
    text: 'Choose the correct antonym for "Barren":',
    options: [
      { id: 'a', text: 'Fertile' },
      { id: 'b', text: 'Empty' },
      { id: 'c', text: 'Dry' },
      { id: 'd', text: 'Harsh' }
    ]
  },
  {
    id: 18,
    type: 'single',
    prompt: 'Select an option',
    text: 'Identify the correctly spelt word:',
    options: [
      { id: 'a', text: 'Accomodation' },
      { id: 'b', text: 'Acomodation' },
      { id: 'c', text: 'Accommodation' },
      { id: 'd', text: 'Acommodation' }
    ]
  },
  {
    id: 19,
    type: 'single',
    prompt: 'Select an option',
    text: 'Find the grammatical error in the sentence: "He is one of the best players who has ever lived."',
    options: [
      { id: 'a', text: 'He is' },
      { id: 'b', text: 'one of the best' },
      { id: 'c', text: 'players who has' },
      { id: 'd', text: 'ever lived' }
    ]
  },
  {
    id: 20,
    type: 'single',
    prompt: 'Select an option',
    text: 'Fill in the blank: She _______ to the market yesterday.',
    options: [
      { id: 'a', text: 'goes' },
      { id: 'b', text: 'gone' },
      { id: 'c', text: 'went' },
      { id: 'd', text: 'going' }
    ]
  },
  {
    id: 21,
    type: 'single',
    prompt: 'Select an option',
    text: 'What is the meaning of the idiom "A piece of cake"?',
    options: [
      { id: 'a', text: 'Something very easy' },
      { id: 'b', text: 'A delicious dessert' },
      { id: 'c', text: 'A difficult task' },
      { id: 'd', text: 'A small portion' }
    ]
  },
  {
    id: 22,
    type: 'single',
    prompt: 'Select an option',
    text: 'Choose the correct preposition: "He is interested _____ learning new languages."',
    options: [
      { id: 'a', text: 'on' },
      { id: 'b', text: 'at' },
      { id: 'c', text: 'in' },
      { id: 'd', text: 'for' }
    ]
  },
  {
    id: 23,
    type: 'single',
    prompt: 'Select an option',
    text: 'Select the correct passive form: "They built this house in 1990."',
    options: [
      { id: 'a', text: 'This house built in 1990.' },
      { id: 'b', text: 'This house was built in 1990.' },
      { id: 'c', text: 'This house is built in 1990.' },
      { id: 'd', text: 'This house had built in 1990.' }
    ]
  },
  {
    id: 24,
    type: 'single',
    prompt: 'Select an option',
    text: 'Choose the appropriate article: "She is _____ honest person."',
    options: [
      { id: 'a', text: 'a' },
      { id: 'b', text: 'an' },
      { id: 'c', text: 'the' },
      { id: 'd', text: 'no article' }
    ]
  },
  {
    id: 25,
    type: 'single',
    prompt: 'Select an option',
    text: 'Which of the following is a noun?',
    options: [
      { id: 'a', text: 'Quickly' },
      { id: 'b', text: 'Beautiful' },
      { id: 'c', text: 'Happiness' },
      { id: 'd', text: 'Run' }
    ]
  },
  {
    id: 26,
    type: 'single',
    prompt: 'Select an option',
    text: 'Choose the correct meaning of "To hit the nail on the head":',
    options: [
      { id: 'a', text: 'To do or say something exactly right' },
      { id: 'b', text: 'To hit someone' },
      { id: 'c', text: 'To build a house' },
      { id: 'd', text: 'To be angry' }
    ]
  },
  {
    id: 27,
    type: 'single',
    prompt: 'Select an option',
    text: 'Select the sentence with correct punctuation:',
    options: [
      { id: 'a', text: 'I love apples, bananas and, oranges.' },
      { id: 'b', text: 'I love apples, bananas, and oranges.' },
      { id: 'c', text: 'I love apples bananas and oranges.' },
      { id: 'd', text: 'I love apples; bananas, and oranges.' }
    ]
  },
  {
    id: 28,
    type: 'single',
    prompt: 'Select an option',
    text: 'Complete the analogy: Hot is to Cold as Day is to ____.',
    options: [
      { id: 'a', text: 'Sun' },
      { id: 'b', text: 'Light' },
      { id: 'c', text: 'Night' },
      { id: 'd', text: 'Star' }
    ]
  },
  {
    id: 29,
    type: 'single',
    prompt: 'Select an option',
    text: 'Choose the correctly used comparative degree:',
    options: [
      { id: 'a', text: 'She is more smarter than him.' },
      { id: 'b', text: 'She is smarter than him.' },
      { id: 'c', text: 'She is the smartest than him.' },
      { id: 'd', text: 'She is smart than him.' }
    ]
  },
  {
    id: 30,
    type: 'single',
    prompt: 'Select an option',
    text: 'Substitute the phrase with a single word: "A person who does not believe in God."',
    options: [
      { id: 'a', text: 'Theist' },
      { id: 'b', text: 'Atheist' },
      { id: 'c', text: 'Agnostic' },
      { id: 'd', text: 'Pacifist' }
    ]
  }
];

const coding: Question[] = [
  {
    id: 1,
    type: 'coding',
    prompt: 'How to Attempt?',
    title: 'Profit Development',
    text: "Tyler Durden is a salesperson and is assigned a task to travel to sell soaps. He must travel to different countries with **S** states each. His manager has also provided him with an integer array **A**, of length **N**. Array 'A' represents a rating list which shows the past sales in a certain state. Below are a few rules for him to follow to increase the efficiency of his travel :-",
    rules: [
      'Tyler should begin his travel from the state which has the lowest rating.',
      'When he starts his travel in a country, he should visit all the states in that country before going to a different country.'
    ],
    postRulesText: 'Your task is to help Tyler plan his travel route and return an integer value representing the country and the rating of the state Tyler will be travelling to in month **M** based on the rating list.',
    notes: [
      'The rating list contains data for all the states together, so the first S ratings are for country 1, the next S ratings are for country 2 and so on.',
      'The month count starts from 1 and if two or more countries have the same lowest rating then choose the country whose state has the second lowest rating.'
    ],
    inputSpecItems: [
      { label: 'input1', description: 'An integer value N, representing the length of the rating list.' },
      { label: 'input2', description: 'An integer value S, representing the number of states in a country.' },
      { label: 'input3', description: 'An integer value M, representing the month number.' },
      { label: 'input4', description: 'An integer array A, representing the rating list.' }
    ],
    outputSpecItems: [
      { label: 'Output1', description: 'Return the country Tyler will be travelling to in month M based on the rating list.' },
      { label: 'Output2', description: 'Return the state Tyler will be travelling to in month M based on the rating list.' }
    ],
    structuredExamples: [
      {
        inputs: [
          { label: 'input1', value: '6' },
          { label: 'input2', value: '3' },
          { label: 'input3', value: '6' },
          { label: 'input4', value: '{2,1,9,3,1,4}' }
        ],
        outputs: [
          { label: 'Output1', value: '2' },
          { label: 'Output2', value: '4' }
        ]
      }
    ],
    explanation: 'There are 6 states where Tyler needs to travel, and each country has 3 states. Based on the rating list, the route of his travel will be:',
    explanationBullets: [
      'Country 1 -> Country 2 (Since the lowest rating is same in both the countries, we look at the second lowest rating and thus, Tyler will start his travel with Country 1)',
      'Country 1: State with rating 1-> State with rating 2 -> State with rating 9',
      'Country 2: State with rating 1-> State with rating 3 -> State with rating 4'
    ],
    explanationFooter: 'So, in month 6, Tyler will be travelling to Country 2 and the state with rating 4.',
    language: 'CSHARP',
    starterCode: `using System;
using System.Collections.Generic;

//Read only region start
public class UserMainCode
{
    //Assume following return types while writing the code for this question.
    public class Result
    {
        public int output1;
        public int output2;
    }

    public Result profitDevelopment(int input1,int input2,int input3,int[] input4)
    {
        //Read only region end
        //Write code here
        throw new NotImplementedException("Method profitDevelopment(int input1,int input2,int input3,int[] input4) not Implemented.");
    }
}`,
    starterCodes: {
      CSHARP: `using System;
using System.Collections.Generic;

//Read only region start
public class UserMainCode
{
    //Assume following return types while writing the code for this question.
    public class Result
    {
        public int output1;
        public int output2;
    }

    public Result profitDevelopment(int input1,int input2,int input3,int[] input4)
    {
        //Read only region end
        //Write code here
        throw new NotImplementedException("Method profitDevelopment(int input1,int input2,int input3,int[] input4) not Implemented.");
    }
}`,
      JAVA17: `import java.io.*;
import java.util.*;

//Read only region start
class UserMainCode
{
    //Assume following return types while writing the code for this question.
    public class Result {
        public final int output1;
        public final int output2;

        public Result(int out1, int out2) {
            output1 = out1;
            output2 = out2;
        }
    }

    public Result profitDevelopment(int input1, int input2, int input3, int[] input4)
    {
        //Read only region end
        //Write code here
        throw new UnsupportedOperationException("profitDevelopment(int input1,int input2,int input3,int[] input4)");
    }
}`,
      PYTHON3: `#Read only region start
class Result(object):
    def __init__(self, arg1, arg2):
        self.output1 = arg1  # int
        self.output2 = arg2  # int

class UserMainCode(object):
    @classmethod
    def profitDevelopment(cls, input1, input2, input3, input4):
        '''
        input1 : int
        input2 : int
        input3 : int
        input4 : int[]

        Expected return type : Result
        '''
        #Read only region end
        #Write code here
        raise NotImplementedError("Method profitDevelopment not implemented.")`,
      CPP: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

//Read only region start
struct Result
{
    int output1;
    int output2;
};

Result profitDevelopment(int input1, int input2, int input3, int input4[])
{
    //Read only region end
    //Write code here
    throw "Method profitDevelopment not implemented.";
}`,
      C: `#include <stdio.h>
#include <stdlib.h>

//Read only region start
struct Result
{
    int output1;
    int output2;
};

struct Result profitDevelopment(int input1, int input2, int input3, int input4[])
{
    //Read only region end
    //Write code here
    struct Result res = {0, 0};
    return res;
}`,
      JAVASCRIPT: `//Read only region start
class Result {
    constructor(output1, output2) {
        this.output1 = output1;
        this.output2 = output2;
    }
}

function profitDevelopment(input1, input2, input3, input4) {
    //Read only region end
    //Write code here
    throw new Error("Method profitDevelopment not implemented.");
}`
    }
  }
];

const cnQuestions: Question[] = [
  {
    id: 32, type: 'single', prompt: 'Select the correct option',
    text: 'What is the primary function of the Network Layer in the OSI model?',
    options: [
      { id: 'a', text: 'Data encryption' },
      { id: 'b', text: 'Error detection' },
      { id: 'c', text: 'Routing and logical addressing' },
      { id: 'd', text: 'Physical connection setup' }
    ]
  },
  {
    id: 33, type: 'single', prompt: 'Select the correct option',
    text: 'Which protocol is used to map IP addresses to MAC addresses?',
    options: [
      { id: 'a', text: 'DNS' },
      { id: 'b', text: 'ARP' },
      { id: 'c', text: 'DHCP' },
      { id: 'd', text: 'ICMP' }
    ]
  },
  {
    id: 34, type: 'single', prompt: 'Select the correct option',
    text: 'What is the standard port number for HTTPS?',
    options: [
      { id: 'a', text: '80' },
      { id: 'b', text: '443' },
      { id: 'c', text: '21' },
      { id: 'd', text: '22' }
    ]
  },
  {
    id: 35, type: 'single', prompt: 'Select the correct option',
    text: 'Which of the following is a Class C IP address?',
    options: [
      { id: 'a', text: '10.0.0.1' },
      { id: 'b', text: '172.16.0.1' },
      { id: 'c', text: '192.168.1.1' },
      { id: 'd', text: '127.0.0.1' }
    ]
  },
  {
    id: 36, type: 'single', prompt: 'Select the correct option',
    text: 'In TCP/IP, which layer is responsible for end-to-end communication?',
    options: [
      { id: 'a', text: 'Application Layer' },
      { id: 'b', text: 'Transport Layer' },
      { id: 'c', text: 'Internet Layer' },
      { id: 'd', text: 'Link Layer' }
    ]
  },
  {
    id: 37, type: 'single', prompt: 'Select the correct option',
    text: 'What does DHCP stand for?',
    options: [
      { id: 'a', text: 'Dynamic Host Configuration Protocol' },
      { id: 'b', text: 'Digital Host Control Protocol' },
      { id: 'c', text: 'Dynamic Hardware Control Protocol' },
      { id: 'd', text: 'Data Handling Configuration Protocol' }
    ]
  },
  {
    id: 38, type: 'single', prompt: 'Select the correct option',
    text: 'Which topology requires a central controller or hub?',
    options: [
      { id: 'a', text: 'Mesh' },
      { id: 'b', text: 'Ring' },
      { id: 'c', text: 'Star' },
      { id: 'd', text: 'Bus' }
    ]
  },
  {
    id: 39, type: 'single', prompt: 'Select the correct option',
    text: 'What is the maximum length of an IPv4 address?',
    options: [
      { id: 'a', text: '32 bits' },
      { id: 'b', text: '64 bits' },
      { id: 'c', text: '128 bits' },
      { id: 'd', text: '256 bits' }
    ]
  },
  {
    id: 40, type: 'single', prompt: 'Select the correct option',
    text: 'Which networking device operates at the Data Link layer?',
    options: [
      { id: 'a', text: 'Router' },
      { id: 'b', text: 'Switch' },
      { id: 'c', text: 'Hub' },
      { id: 'd', text: 'Repeater' }
    ]
  },
  {
    id: 41, type: 'single', prompt: 'Select the correct option',
    text: 'What does a Subnet Mask do?',
    options: [
      { id: 'a', text: 'Hides your IP from hackers' },
      { id: 'b', text: 'Divides an IP address into network and host addresses' },
      { id: 'c', text: 'Encrypts the data packet' },
      { id: 'd', text: 'Translates domain names to IP addresses' }
    ]
  },
  {
    id: 42, type: 'single', prompt: 'Select the correct option',
    text: 'What protocol relies on a three-way handshake?',
    options: [
      { id: 'a', text: 'UDP' },
      { id: 'b', text: 'TCP' },
      { id: 'c', text: 'ICMP' },
      { id: 'd', text: 'IGMP' }
    ]
  },
  {
    id: 43, type: 'single', prompt: 'Select the correct option',
    text: 'Which utility is used to determine the path data takes to a destination?',
    options: [
      { id: 'a', text: 'ping' },
      { id: 'b', text: 'netstat' },
      { id: 'c', text: 'traceroute' },
      { id: 'd', text: 'ipconfig' }
    ]
  },
  {
    id: 44, type: 'single', prompt: 'Select the correct option',
    text: 'What is the purpose of NAT (Network Address Translation)?',
    options: [
      { id: 'a', text: 'Assigning dynamic IP addresses' },
      { id: 'b', text: 'Resolving MAC to IP' },
      { id: 'c', text: 'Allowing multiple devices on a local network to share a single public IP' },
      { id: 'd', text: 'Routing packets across AS (Autonomous Systems)' }
    ]
  },
  {
    id: 45, type: 'single', prompt: 'Select the correct option',
    text: 'In Wi-Fi terminology, what does SSID stand for?',
    options: [
      { id: 'a', text: 'Secure System Identification' },
      { id: 'b', text: 'Service Set Identifier' },
      { id: 'c', text: 'Standard Signal Indicator Device' },
      { id: 'd', text: 'System Security ID' }
    ]
  },
  {
    id: 46, type: 'single', prompt: 'Select the correct option',
    text: 'What is the primary function of a Firewall?',
    options: [
      { id: 'a', text: 'To speed up internet connections' },
      { id: 'b', text: 'To monitor and control incoming and outgoing network traffic' },
      { id: 'c', text: 'To resolve domain names' },
      { id: 'd', text: 'To assign IP addresses to hosts' }
    ]
  }
];

const dbmsQuestions: Question[] = [
  {
    id: 47, type: 'single', prompt: 'Select the correct option',
    text: 'What is the primary key used for in a relational database?',
    options: [
      { id: 'a', text: 'To sort the records alphabetically' },
      { id: 'b', text: 'To uniquely identify each record in a table' },
      { id: 'c', text: 'To link multiple databases together' },
      { id: 'd', text: 'To define the data type of a column' }
    ]
  },
  {
    id: 48, type: 'single', prompt: 'Select the correct option',
    text: 'Which normal form focuses on removing partial dependencies?',
    options: [
      { id: 'a', text: '1NF' },
      { id: 'b', text: '2NF' },
      { id: 'c', text: '3NF' },
      { id: 'd', text: 'BCNF' }
    ]
  },
  {
    id: 49, type: 'single', prompt: 'Select the correct option',
    text: 'What does ACID stand for in the context of transactions?',
    options: [
      { id: 'a', text: 'Atomicity, Consistency, Isolation, Durability' },
      { id: 'b', text: 'Accuracy, Completeness, Isolation, Dependency' },
      { id: 'c', text: 'Atomicity, Concurrency, Isolation, Durability' },
      { id: 'd', text: 'Allocation, Consistency, Integrity, Dependency' }
    ]
  },
  {
    id: 50, type: 'single', prompt: 'Select the correct option',
    text: 'Which SQL statement is used to remove a table schema completely?',
    options: [
      { id: 'a', text: 'DELETE' },
      { id: 'b', text: 'REMOVE' },
      { id: 'c', text: 'DROP' },
      { id: 'd', text: 'TRUNCATE' }
    ]
  },
  {
    id: 51, type: 'single', prompt: 'Select the correct option',
    text: 'What type of JOIN returns all rows when there is a match in either the left or right table?',
    options: [
      { id: 'a', text: 'INNER JOIN' },
      { id: 'b', text: 'LEFT JOIN' },
      { id: 'c', text: 'RIGHT JOIN' },
      { id: 'd', text: 'FULL OUTER JOIN' }
    ]
  },
  {
    id: 52, type: 'single', prompt: 'Select the correct option',
    text: 'Which of the following is a NoSQL database?',
    options: [
      { id: 'a', text: 'PostgreSQL' },
      { id: 'b', text: 'MongoDB' },
      { id: 'c', text: 'Oracle' },
      { id: 'd', text: 'MySQL' }
    ]
  },
  {
    id: 53, type: 'single', prompt: 'Select the correct option',
    text: 'What is a foreign key?',
    options: [
      { id: 'a', text: 'A key assigned by the database administrator' },
      { id: 'b', text: 'A key that uniquely identifies a row in its own table' },
      { id: 'c', text: 'A field that links to the primary key of another table' },
      { id: 'd', text: 'An encrypted key for secure access' }
    ]
  },
  {
    id: 54, type: 'single', prompt: 'Select the correct option',
    text: 'Which property guarantees that once a transaction is committed, it remains in the system even in case of a crash?',
    options: [
      { id: 'a', text: 'Atomicity' },
      { id: 'b', text: 'Consistency' },
      { id: 'c', text: 'Isolation' },
      { id: 'd', text: 'Durability' }
    ]
  },
  {
    id: 55, type: 'single', prompt: 'Select the correct option',
    text: 'Which constraint ensures that all values in a column are different?',
    options: [
      { id: 'a', text: 'NOT NULL' },
      { id: 'b', text: 'UNIQUE' },
      { id: 'c', text: 'DEFAULT' },
      { id: 'd', text: 'CHECK' }
    ]
  },
  {
    id: 56, type: 'single', prompt: 'Select the correct option',
    text: 'In E-R modeling, what does a diamond shape represent?',
    options: [
      { id: 'a', text: 'Entity' },
      { id: 'b', text: 'Attribute' },
      { id: 'c', text: 'Relationship' },
      { id: 'd', text: 'Weak Entity' }
    ]
  },
  {
    id: 57, type: 'single', prompt: 'Select the correct option',
    text: 'What is a view in a database?',
    options: [
      { id: 'a', text: 'A backup copy of a table' },
      { id: 'b', text: 'A virtual table based on the result-set of an SQL statement' },
      { id: 'c', text: 'A physical index used for performance' },
      { id: 'd', text: 'A temporary table that deletes after session ends' }
    ]
  },
  {
    id: 58, type: 'single', prompt: 'Select the correct option',
    text: 'What does DML stand for?',
    options: [
      { id: 'a', text: 'Data Manipulation Language' },
      { id: 'b', text: 'Data Definition Language' },
      { id: 'c', text: 'Database Management Language' },
      { id: 'd', text: 'Data Modeling Language' }
    ]
  },
  {
    id: 59, type: 'single', prompt: 'Select the correct option',
    text: 'Which SQL clause is used to filter the results of a GROUP BY operation?',
    options: [
      { id: 'a', text: 'WHERE' },
      { id: 'b', text: 'ORDER BY' },
      { id: 'c', text: 'HAVING' },
      { id: 'd', text: 'FILTER' }
    ]
  },
  {
    id: 60, type: 'single', prompt: 'Select the correct option',
    text: 'What is the purpose of an index?',
    options: [
      { id: 'a', text: 'To compress the data' },
      { id: 'b', text: 'To speed up data retrieval operations' },
      { id: 'c', text: 'To enforce referential integrity' },
      { id: 'd', text: 'To securely encrypt passwords' }
    ]
  },
  {
    id: 61, type: 'single', prompt: 'Select the correct option',
    text: 'Which of the following describes a Deadlock?',
    options: [
      { id: 'a', text: 'When a database connection drops unexpectedly' },
      { id: 'b', text: 'When two or more transactions are waiting for each other to release locks' },
      { id: 'c', text: 'When a query runs infinitely without returning results' },
      { id: 'd', text: 'When the storage disk reaches maximum capacity' }
    ]
  }
];

export const sections: Section[] = [
  { id: 'sec1', name: '1. Hands-On Programming', questions: coding },
  { id: 'sec2', name: '2. Aptitude', questions: aptitude },
  { id: 'sec3', name: '3. English', questions: english },
  { id: 'sec4', name: '4. Computer Network', questions: cnQuestions },
  { id: 'sec5', name: '5. DBMS', questions: dbmsQuestions }
];
