const QUESTIONS = [
  // Specimen 2017
  { paper: "Specimen 2017", topic: 10, num: 19, themes: ["maintenance", "foreign-policy"], text: '"Successful foreign policy was essential for the maintenance of power by authoritarian leaders." With reference to one authoritarian leader, to what extent do you agree with this statement?' },
  { paper: "Specimen 2017", topic: 10, num: 20, themes: ["policies", "women"], text: "Compare and contrast the impact on women of the policies of two authoritarian states, each chosen from a different region." },
  { paper: "Specimen 2017", topic: 11, num: 21, themes: ["civil-war", "ideology", "causes"], text: "Examine the role of ideology in causing two 20th-century civil wars, each chosen from a different region." },
  { paper: "Specimen 2017", topic: 11, num: 22, themes: ["technology", "outcome"], text: "Compare and contrast the role of technology in determining the outcome of two 20th-century wars." },

  // May 2017
  { paper: "May 2017", topic: 10, num: 19, themes: ["emergence", "economic"], text: '"The conditions in which authoritarian states emerged were mainly determined by economic factors." Discuss with reference to two authoritarian states.' },
  { paper: "May 2017", topic: 10, num: 20, themes: ["maintenance", "methods"], text: "Compare and contrast the methods used to maintain power in two authoritarian states, each from a different region." },
  { paper: "May 2017", topic: 11, num: 21, themes: ["civil-war", "foreign-powers", "outcome"], text: '"The influence of foreign powers determined the outcome of 20th century civil wars." Discuss with reference to two wars.' },
  { paper: "May 2017", topic: 11, num: 22, themes: ["women", "effects"], text: '"The effects of war on the role and status of women were mostly beneficial." Discuss with reference to two wars.' },

  // November 2017
  { paper: "November 2017", topic: 10, num: 19, themes: ["emergence", "economic"], text: "To what extent did economic factors contribute to the emergence of two authoritarian states, each from a different region?" },
  { paper: "November 2017", topic: 10, num: 20, themes: ["maintenance", "opposition"], text: '"The maintenance of power was dependent on the successful control of opposition." Discuss with reference to two authoritarian leaders.' },
  { paper: "November 2017", topic: 11, num: 21, themes: ["mobilisation", "outcome"], text: "Evaluate the impact of the mobilisation of human and economic resources upon the outcome of one 20th-century war." },
  { paper: "November 2017", topic: 11, num: 22, themes: ["women", "effects"], text: "Evaluate the impact of two 20th-century wars on the role and status of women." },

  // May 2018
  { paper: "May 2018", topic: 10, num: 19, themes: ["emergence", "propaganda"], text: "Compare and contrast the importance of propaganda to the emergence of two authoritarian states." },
  { paper: "May 2018", topic: 10, num: 20, themes: ["maintenance", "control"], text: "To what extent was authoritarian control achieved in two 20th-century states?" },
  { paper: "May 2018", topic: 11, num: 21, themes: ["causes", "long-term", "short-term"], text: "Examine the long- and short-term causes of one 20th-century war." },
  { paper: "May 2018", topic: 11, num: 22, themes: ["political-impact", "effects"], text: "With reference to one 20th-century war, compare and contrast the political repercussions for two countries." },

  // November 2018
  { paper: "November 2018", topic: 10, num: 19, themes: ["maintenance", "foreign-policy"], text: "Examine the impact of the foreign policy of two authoritarian states on the maintenance of power in those states." },
  { paper: "November 2018", topic: 10, num: 20, themes: ["policies", "social", "economic"], text: '"Social and economic policies in authoritarian states did not always achieve their aims." Discuss with reference to one authoritarian state.' },
  { paper: "November 2018", topic: 11, num: 21, themes: ["technology", "outcome"], text: "Discuss the importance of technological developments to the outcome of two 20th-century wars, each from a different region." },
  { paper: "November 2018", topic: 11, num: 22, themes: ["territorial", "effects"], text: '"Territorial changes were the most significant consequence of war." Discuss with reference to two wars.' },

  // May 2019 TZ1
  { paper: "May 2019 TZ1", topic: 10, num: 19, themes: ["maintenance", "force"], text: '"The use of force was the most important method used to maintain power in authoritarian states." Discuss with reference to two authoritarian states.' },
  { paper: "May 2019 TZ1", topic: 10, num: 20, themes: ["policies", "women"], text: "Compare and contrast the impact of the policies of two authoritarian states on women." },
  { paper: "May 2019 TZ1", topic: 11, num: 21, themes: ["civil-war", "foreign-powers", "outcome"], text: '"Foreign powers did not determine the outcome of civil wars." Discuss with reference to two civil wars, each from a different region.' },
  { paper: "May 2019 TZ1", topic: 11, num: 22, themes: ["peacemaking", "effects"], text: "Examine the effects of the peacemaking processes that followed two 20th-century wars." },

  // May 2019 TZ2
  { paper: "May 2019 TZ2", topic: 10, num: 19, themes: ["maintenance", "opposition"], text: '"Control of opposition was the most important method used to maintain power in authoritarian states." Discuss with reference to two authoritarian states.' },
  { paper: "May 2019 TZ2", topic: 10, num: 20, themes: ["policies", "women"], text: "Compare and contrast the impact of the policies of two authoritarian states on women." },
  { paper: "May 2019 TZ2", topic: 11, num: 21, themes: ["civil-war", "foreign-powers", "outcome"], text: '"Foreign powers did not determine the outcome of civil wars." Discuss with reference to two civil wars, each from a different region.' },
  { paper: "May 2019 TZ2", topic: 11, num: 22, themes: ["women", "effects"], text: "With reference to two 20th-century wars, each from a different region, compare and contrast the effects of war on the role and status of women." },

  // November 2019
  { paper: "November 2019", topic: 10, num: 19, themes: ["emergence", "force"], text: "Compare and contrast the importance of the use of force on the emergence of two authoritarian states, each from a different region." },
  { paper: "November 2019", topic: 10, num: 20, themes: ["maintenance", "economic", "policies"], text: "Evaluate the impact of domestic economic policies on the maintenance of power in two authoritarian states, each from a different region." },
  { paper: "November 2019", topic: 11, num: 21, themes: ["guerrilla", "outcome"], text: "Discuss the impact of guerrilla warfare on the outcome of two 20th century wars." },
  { paper: "November 2019", topic: 11, num: 22, themes: ["territorial", "peacemaking", "effects"], text: '"Territorial changes were the most significant challenge to successful peacemaking." Discuss with reference to the effects of two 20th century wars.' },

  // November 2020
  { paper: "November 2020", topic: 10, num: 19, themes: ["maintenance", "force"], text: "Compare and contrast the use of force in the maintenance of power in two authoritarian states." },
  { paper: "November 2020", topic: 10, num: 20, themes: ["maintenance", "control"], text: '"Authoritarian states had total control over the population." With reference to two states, to what extent do you agree with this statement?' },
  { paper: "November 2020", topic: 11, num: 21, themes: ["territorial", "causes"], text: '"Territorial disputes were the main cause of wars." Discuss with reference to two wars, each chosen from a different region.' },
  { paper: "November 2020", topic: 11, num: 22, themes: ["mobilisation", "outcome"], text: "Discuss the impact of the mobilisation of human and economic resources on the outcome of two wars." },

  // May 2021
  { paper: "May 2021", topic: 10, num: 19, themes: ["maintenance", "foreign-policy"], text: "Evaluate the impact of foreign policy on the maintenance of power in two authoritarian states, each from a different region." },
  { paper: "May 2021", topic: 10, num: 20, themes: ["maintenance", "control"], text: '"Full authoritarian control could not be achieved." With reference to two states, to what extent do you agree with this statement?' },

  // November 2021
  { paper: "November 2021", topic: 10, num: 19, themes: ["emergence", "propaganda"], text: '"Propaganda was the key factor in the emergence of authoritarian states." Discuss with reference to two states, each from a different region.' },
  { paper: "November 2021", topic: 10, num: 20, themes: ["maintenance", "opposition"], text: "Evaluate the effectiveness of methods used to control opposition in two authoritarian states, each chosen from a different region." },
  { paper: "November 2021", topic: 11, num: 21, themes: ["civil-war", "foreign-powers", "outcome"], text: "Evaluate the importance of foreign influence to the outcome of two civil wars." },

  // May 2022
  { paper: "May 2022", topic: 10, num: 19, themes: ["emergence", "political-weakness"], text: '"Weak political systems were the most significant factor in the emergence of authoritarian states." Discuss with reference to two states.' },
  { paper: "May 2022", topic: 10, num: 20, themes: ["policies", "social"], text: "Evaluate the impact of social policies in two authoritarian states." },
  { paper: "May 2022", topic: 11, num: 21, themes: ["causes", "long-term"], text: "Compare and contrast the long-term causes of two wars." },
  { paper: "May 2022", topic: 11, num: 22, themes: ["civil-war", "foreign-powers", "outcome"], text: "Examine the impact of foreign powers on the outcome of two civil wars." },

  // November 2022
  { paper: "November 2022", topic: 10, num: 19, themes: ["emergence", "political-weakness"], text: "To what extent did the weaknesses of political systems lead to the emergence of authoritarian states in two countries, each chosen from a different region?" },
  { paper: "November 2022", topic: 10, num: 20, themes: ["maintenance", "foreign-policy"], text: "To what extent was foreign policy the most important factor in the maintenance of power in two authoritarian states?" },
  { paper: "November 2022", topic: 11, num: 21, themes: ["causes", "short-term"], text: "Compare and contrast the short-term causes of two wars." },
  { paper: "November 2022", topic: 11, num: 22, themes: ["political-impact", "effects"], text: "Evaluate the short-term political impact of two wars, each chosen from a different region." },

  // May 2023
  { paper: "May 2023", topic: 10, num: 19, themes: ["emergence", "economic"], text: '"Economic conditions were the most important factor in the emergence of authoritarian states." Discuss with reference to two states, each chosen from a different region.' },
  { paper: "May 2023", topic: 10, num: 20, themes: ["maintenance", "charismatic"], text: "Evaluate the importance of charismatic leadership to the maintenance of power in two authoritarian states." },
  { paper: "May 2023", topic: 11, num: 21, themes: ["causes", "economic"], text: '"Economic factors were the most significant cause of war." Discuss with reference to two wars, each chosen from a different region.' },
  { paper: "May 2023", topic: 11, num: 22, themes: ["peacemaking", "effects"], text: '"Peacemaking largely failed." With reference to two wars, to what extent do you agree with this statement?' },

  // November 2023
  { paper: "November 2023", topic: 10, num: 19, themes: ["emergence", "war"], text: "Evaluate the impact of war on the emergence of two authoritarian states, each chosen from a different region." },
  { paper: "November 2023", topic: 10, num: 20, themes: ["maintenance", "foreign-policy"], text: "Evaluate the impact of foreign policy on the maintenance of power in two authoritarian states." },
  { paper: "November 2023", topic: 11, num: 21, themes: ["civil-war", "causes", "short-term"], text: "Compare and contrast the short-term causes of two civil wars." },
  { paper: "November 2023", topic: 11, num: 22, themes: ["political-impact", "effects"], text: "Discuss the short-term political impact of two wars, each chosen from a different region." },

  // May 2024
  { paper: "May 2024", topic: 10, num: 19, themes: ["maintenance", "propaganda"], text: "To what extent was propaganda the most important factor in maintaining power in two 20th century authoritarian states?" },
  { paper: "May 2024", topic: 10, num: 20, themes: ["policies", "social"], text: "To what extent did the social policies of two 20th century authoritarian states lead to significant change?" },
  { paper: "May 2024", topic: 11, num: 21, themes: ["civil-war", "foreign-powers", "outcome"], text: "Evaluate the impact of foreign influence on the outcome of two 20th century civil wars, each chosen from a different region." },
  { paper: "May 2024", topic: 11, num: 22, themes: ["peacemaking", "effects"], text: '"Further conflict was rarely prevented." Discuss with reference to peacemaking after two 20th century wars.' },

  // November 2024
  { paper: "November 2024", topic: 10, num: 19, themes: ["emergence", "conditions"], text: "Compare and contrast the conditions in which two 20th-century authoritarian states emerged, each chosen from a different region." },
  { paper: "November 2024", topic: 10, num: 20, themes: ["maintenance", "control"], text: '"Authoritarian control was complete." With reference to two 20th-century states, to what extent do you agree with this statement?' },
  { paper: "November 2024", topic: 11, num: 21, themes: ["mobilisation", "outcome"], text: '"The mobilization of human and economic resources was the most important factor determining the outcome of wars." Discuss with reference to two 20th-century wars.' },
  { paper: "November 2024", topic: 11, num: 22, themes: ["political-impact", "effects"], text: "Evaluate the short-term political impact of two 20th-century wars, each chosen from a different region." },

  // May 2025
  { paper: "May 2025", topic: 10, num: 19, themes: ["emergence", "social-division"], text: "To what extent was social division the most significant factor in the emergence of two 20th century authoritarian states, each chosen from a different region?" },
  { paper: "May 2025", topic: 10, num: 20, themes: ["maintenance", "control"], text: '"Attempts to establish authoritarian control were unsuccessful." With reference to two 20th century authoritarian states, to what extent do you agree with this statement?' },
  { paper: "May 2025", topic: 11, num: 21, themes: ["causes", "economic"], text: "Evaluate the significance of economic causes to the outbreak of two 20th century wars." },
  { paper: "May 2025", topic: 11, num: 22, themes: ["peacemaking", "effects"], text: '"Post-war peacemaking was rarely successful." With reference to two 20th century wars, to what extent do you agree with this statement?' },

  // November 2025
  { paper: "November 2025", topic: 10, num: 19, themes: ["emergence", "economic"], text: "Evaluate the importance of economic factors in the emergence of two authoritarian states." },
  { paper: "November 2025", topic: 10, num: 20, themes: ["maintenance", "charismatic"], text: '"Charismatic leadership was the key factor in the maintenance of power." With reference to two authoritarian states, to what extent do you agree with this statement?' },
  { paper: "November 2025", topic: 11, num: 21, themes: ["causes", "territorial"], text: "To what extent were territorial disputes the most important cause of two 20th-century wars?" },
  { paper: "November 2025", topic: 11, num: 22, themes: ["civil-war", "foreign-powers", "outcome"], text: '"Foreign involvement was the most important factor leading to victory in civil wars." Discuss with reference to two 20th-century civil wars, each chosen from a different region.' },
];
