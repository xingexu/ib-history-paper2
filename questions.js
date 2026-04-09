const QUESTIONS = [
  // Specimen 2017
  { paper: "Specimen 2017", topic: 10, num: 19, family: "Foreign Policy & Maintenance", text: '"Successful foreign policy was essential for the maintenance of power by authoritarian leaders." With reference to one authoritarian leader, to what extent do you agree with this statement?' },
  { paper: "Specimen 2017", topic: 10, num: 20, family: "Policies on Women", text: "Compare and contrast the impact on women of the policies of two authoritarian states, each chosen from a different region." },
  { paper: "Specimen 2017", topic: 11, num: 21, family: "Ideology in Civil Wars", text: "Examine the role of ideology in causing two 20th-century civil wars, each chosen from a different region." },
  { paper: "Specimen 2017", topic: 11, num: 22, family: "Technology & Outcome", text: "Compare and contrast the role of technology in determining the outcome of two 20th-century wars." },

  // May 2017
  { paper: "May 2017", topic: 10, num: 19, family: "Economic Factors in Emergence", text: '"The conditions in which authoritarian states emerged were mainly determined by economic factors." Discuss with reference to two authoritarian states.' },
  { paper: "May 2017", topic: 10, num: 20, family: "Methods to Maintain Power", text: "Compare and contrast the methods used to maintain power in two authoritarian states, each from a different region." },
  { paper: "May 2017", topic: 11, num: 21, family: "Foreign Involvement in Civil Wars", text: '"The influence of foreign powers determined the outcome of 20th century civil wars." Discuss with reference to two wars.' },
  { paper: "May 2017", topic: 11, num: 22, family: "Women & War", text: '"The effects of war on the role and status of women were mostly beneficial." Discuss with reference to two wars.' },

  // November 2017
  { paper: "November 2017", topic: 10, num: 19, family: "Economic Factors in Emergence", text: "To what extent did economic factors contribute to the emergence of two authoritarian states, each from a different region?" },
  { paper: "November 2017", topic: 10, num: 20, family: "Control of Opposition", text: '"The maintenance of power was dependent on the successful control of opposition." Discuss with reference to two authoritarian leaders.' },
  { paper: "November 2017", topic: 11, num: 21, family: "Mobilisation & Outcome", text: "Evaluate the impact of the mobilisation of human and economic resources upon the outcome of one 20th-century war." },
  { paper: "November 2017", topic: 11, num: 22, family: "Women & War", text: "Evaluate the impact of two 20th-century wars on the role and status of women." },

  // May 2018
  { paper: "May 2018", topic: 10, num: 19, family: "Propaganda in Emergence", text: "Compare and contrast the importance of propaganda to the emergence of two authoritarian states." },
  { paper: "May 2018", topic: 10, num: 20, family: "Extent of Authoritarian Control", text: "To what extent was authoritarian control achieved in two 20th-century states?" },
  { paper: "May 2018", topic: 11, num: 21, family: "Long- & Short-Term Causes", text: "Examine the long- and short-term causes of one 20th-century war." },
  { paper: "May 2018", topic: 11, num: 22, family: "Political Repercussions", text: "With reference to one 20th-century war, compare and contrast the political repercussions for two countries." },

  // November 2018
  { paper: "November 2018", topic: 10, num: 19, family: "Foreign Policy & Maintenance", text: "Examine the impact of the foreign policy of two authoritarian states on the maintenance of power in those states." },
  { paper: "November 2018", topic: 10, num: 20, family: "Social & Economic Policies", text: '"Social and economic policies in authoritarian states did not always achieve their aims." Discuss with reference to one authoritarian state.' },
  { paper: "November 2018", topic: 11, num: 21, family: "Technology & Outcome", text: "Discuss the importance of technological developments to the outcome of two 20th-century wars, each from a different region." },
  { paper: "November 2018", topic: 11, num: 22, family: "Territorial Changes as Consequence", text: '"Territorial changes were the most significant consequence of war." Discuss with reference to two wars.' },

  // May 2019 TZ1
  { paper: "May 2019 TZ1", topic: 10, num: 19, family: "Use of Force in Maintenance", text: '"The use of force was the most important method used to maintain power in authoritarian states." Discuss with reference to two authoritarian states.' },
  { paper: "May 2019 TZ1", topic: 10, num: 20, family: "Policies on Women", text: "Compare and contrast the impact of the policies of two authoritarian states on women." },
  { paper: "May 2019 TZ1", topic: 11, num: 21, family: "Foreign Involvement in Civil Wars", text: '"Foreign powers did not determine the outcome of civil wars." Discuss with reference to two civil wars, each from a different region.' },
  { paper: "May 2019 TZ1", topic: 11, num: 22, family: "Peacemaking", text: "Examine the effects of the peacemaking processes that followed two 20th-century wars." },

  // May 2019 TZ2
  { paper: "May 2019 TZ2", topic: 10, num: 19, family: "Control of Opposition", text: '"Control of opposition was the most important method used to maintain power in authoritarian states." Discuss with reference to two authoritarian states.' },
  { paper: "May 2019 TZ2", topic: 10, num: 20, family: "Policies on Women", text: "Compare and contrast the impact of the policies of two authoritarian states on women." },
  { paper: "May 2019 TZ2", topic: 11, num: 21, family: "Foreign Involvement in Civil Wars", text: '"Foreign powers did not determine the outcome of civil wars." Discuss with reference to two civil wars, each from a different region.' },
  { paper: "May 2019 TZ2", topic: 11, num: 22, family: "Women & War", text: "With reference to two 20th-century wars, each from a different region, compare and contrast the effects of war on the role and status of women." },

  // November 2019
  { paper: "November 2019", topic: 10, num: 19, family: "Use of Force in Emergence", text: "Compare and contrast the importance of the use of force on the emergence of two authoritarian states, each from a different region." },
  { paper: "November 2019", topic: 10, num: 20, family: "Domestic Economic Policies", text: "Evaluate the impact of domestic economic policies on the maintenance of power in two authoritarian states, each from a different region." },
  { paper: "November 2019", topic: 11, num: 21, family: "Guerrilla Warfare", text: "Discuss the impact of guerrilla warfare on the outcome of two 20th century wars." },
  { paper: "November 2019", topic: 11, num: 22, family: "Peacemaking", text: '"Territorial changes were the most significant challenge to successful peacemaking." Discuss with reference to the effects of two 20th century wars.' },

  // November 2020
  { paper: "November 2020", topic: 10, num: 19, family: "Use of Force in Maintenance", text: "Compare and contrast the use of force in the maintenance of power in two authoritarian states." },
  { paper: "November 2020", topic: 10, num: 20, family: "Extent of Authoritarian Control", text: '"Authoritarian states had total control over the population." With reference to two states, to what extent do you agree with this statement?' },
  { paper: "November 2020", topic: 11, num: 21, family: "Territorial Disputes as Cause", text: '"Territorial disputes were the main cause of wars." Discuss with reference to two wars, each chosen from a different region.' },
  { paper: "November 2020", topic: 11, num: 22, family: "Mobilisation & Outcome", text: "Discuss the impact of the mobilisation of human and economic resources on the outcome of two wars." },

  // May 2021
  { paper: "May 2021", topic: 10, num: 19, family: "Foreign Policy & Maintenance", text: "Evaluate the impact of foreign policy on the maintenance of power in two authoritarian states, each from a different region." },
  { paper: "May 2021", topic: 10, num: 20, family: "Extent of Authoritarian Control", text: '"Full authoritarian control could not be achieved." With reference to two states, to what extent do you agree with this statement?' },

  // November 2021
  { paper: "November 2021", topic: 10, num: 19, family: "Propaganda in Emergence", text: '"Propaganda was the key factor in the emergence of authoritarian states." Discuss with reference to two states, each from a different region.' },
  { paper: "November 2021", topic: 10, num: 20, family: "Control of Opposition", text: "Evaluate the effectiveness of methods used to control opposition in two authoritarian states, each chosen from a different region." },
  { paper: "November 2021", topic: 11, num: 21, family: "Foreign Involvement in Civil Wars", text: "Evaluate the importance of foreign influence to the outcome of two civil wars." },

  // May 2022
  { paper: "May 2022", topic: 10, num: 19, family: "Weak Political Systems", text: '"Weak political systems were the most significant factor in the emergence of authoritarian states." Discuss with reference to two states.' },
  { paper: "May 2022", topic: 10, num: 20, family: "Social Policies", text: "Evaluate the impact of social policies in two authoritarian states." },
  { paper: "May 2022", topic: 11, num: 21, family: "Long-Term Causes", text: "Compare and contrast the long-term causes of two wars." },
  { paper: "May 2022", topic: 11, num: 22, family: "Foreign Involvement in Civil Wars", text: "Examine the impact of foreign powers on the outcome of two civil wars." },

  // November 2022
  { paper: "November 2022", topic: 10, num: 19, family: "Weak Political Systems", text: "To what extent did the weaknesses of political systems lead to the emergence of authoritarian states in two countries, each chosen from a different region?" },
  { paper: "November 2022", topic: 10, num: 20, family: "Foreign Policy & Maintenance", text: "To what extent was foreign policy the most important factor in the maintenance of power in two authoritarian states?" },
  { paper: "November 2022", topic: 11, num: 21, family: "Short-Term Causes", text: "Compare and contrast the short-term causes of two wars." },
  { paper: "November 2022", topic: 11, num: 22, family: "Short-Term Political Impact", text: "Evaluate the short-term political impact of two wars, each chosen from a different region." },

  // May 2023
  { paper: "May 2023", topic: 10, num: 19, family: "Economic Factors in Emergence", text: '"Economic conditions were the most important factor in the emergence of authoritarian states." Discuss with reference to two states, each chosen from a different region.' },
  { paper: "May 2023", topic: 10, num: 20, family: "Charismatic Leadership", text: "Evaluate the importance of charismatic leadership to the maintenance of power in two authoritarian states." },
  { paper: "May 2023", topic: 11, num: 21, family: "Economic Causes of War", text: '"Economic factors were the most significant cause of war." Discuss with reference to two wars, each chosen from a different region.' },
  { paper: "May 2023", topic: 11, num: 22, family: "Peacemaking", text: '"Peacemaking largely failed." With reference to two wars, to what extent do you agree with this statement?' },

  // November 2023
  { paper: "November 2023", topic: 10, num: 19, family: "War in Emergence", text: "Evaluate the impact of war on the emergence of two authoritarian states, each chosen from a different region." },
  { paper: "November 2023", topic: 10, num: 20, family: "Foreign Policy & Maintenance", text: "Evaluate the impact of foreign policy on the maintenance of power in two authoritarian states." },
  { paper: "November 2023", topic: 11, num: 21, family: "Short-Term Causes", text: "Compare and contrast the short-term causes of two civil wars." },
  { paper: "November 2023", topic: 11, num: 22, family: "Short-Term Political Impact", text: "Discuss the short-term political impact of two wars, each chosen from a different region." },

  // May 2024
  { paper: "May 2024", topic: 10, num: 19, family: "Propaganda in Maintenance", text: "To what extent was propaganda the most important factor in maintaining power in two 20th century authoritarian states?" },
  { paper: "May 2024", topic: 10, num: 20, family: "Social Policies", text: "To what extent did the social policies of two 20th century authoritarian states lead to significant change?" },
  { paper: "May 2024", topic: 11, num: 21, family: "Foreign Involvement in Civil Wars", text: "Evaluate the impact of foreign influence on the outcome of two 20th century civil wars, each chosen from a different region." },
  { paper: "May 2024", topic: 11, num: 22, family: "Peacemaking", text: '"Further conflict was rarely prevented." Discuss with reference to peacemaking after two 20th century wars.' },

  // November 2024
  { paper: "November 2024", topic: 10, num: 19, family: "Conditions in Emergence", text: "Compare and contrast the conditions in which two 20th-century authoritarian states emerged, each chosen from a different region." },
  { paper: "November 2024", topic: 10, num: 20, family: "Extent of Authoritarian Control", text: '"Authoritarian control was complete." With reference to two 20th-century states, to what extent do you agree with this statement?' },
  { paper: "November 2024", topic: 11, num: 21, family: "Mobilisation & Outcome", text: '"The mobilization of human and economic resources was the most important factor determining the outcome of wars." Discuss with reference to two 20th-century wars.' },
  { paper: "November 2024", topic: 11, num: 22, family: "Short-Term Political Impact", text: "Evaluate the short-term political impact of two 20th-century wars, each chosen from a different region." },

  // May 2025
  { paper: "May 2025", topic: 10, num: 19, family: "Social Division in Emergence", text: "To what extent was social division the most significant factor in the emergence of two 20th century authoritarian states, each chosen from a different region?" },
  { paper: "May 2025", topic: 10, num: 20, family: "Attempts at Authoritarian Control", text: '"Attempts to establish authoritarian control were unsuccessful." With reference to two 20th century authoritarian states, to what extent do you agree with this statement?' },
  { paper: "May 2025", topic: 11, num: 21, family: "Economic Causes of War", text: "Evaluate the significance of economic causes to the outbreak of two 20th century wars." },
  { paper: "May 2025", topic: 11, num: 22, family: "Peacemaking", text: '"Post-war peacemaking was rarely successful." With reference to two 20th century wars, to what extent do you agree with this statement?' },

  // November 2025
  { paper: "November 2025", topic: 10, num: 19, family: "Economic Factors in Emergence", text: "Evaluate the importance of economic factors in the emergence of two authoritarian states." },
  { paper: "November 2025", topic: 10, num: 20, family: "Charismatic Leadership", text: '"Charismatic leadership was the key factor in the maintenance of power." With reference to two authoritarian states, to what extent do you agree with this statement?' },
  { paper: "November 2025", topic: 11, num: 21, family: "Territorial Disputes as Cause", text: "To what extent were territorial disputes the most important cause of two 20th-century wars?" },
  { paper: "November 2025", topic: 11, num: 22, family: "Foreign Involvement in Civil Wars", text: '"Foreign involvement was the most important factor leading to victory in civil wars." Discuss with reference to two 20th-century civil wars, each chosen from a different region.' },
];
