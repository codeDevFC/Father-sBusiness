export interface BibleStudy {
  id: string;
  title: string;
  description: string;
  scripture: string[];
  keyPoints: string[];
  discussionQuestions: string[];
  applicationQuestions: string[];
  spiritOfProphecyRef?: string;
  duration?: string;
  targetAudience: string[];
}

export interface StudySeries {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  totalLessons: number;
  targetAudience: string[];
  lessons: BibleStudy[];
}

// FAITH SERIES - Understanding Faith
export const faithSeries: StudySeries = {
  id: "faith",
  title: "The Faith Series",
  description: "Through Jesus' ministry, He taught His disciples what faith is all about. Discover the blessings for those who apply these principles.",
  icon: "Heart",
  color: "from-blue-600 to-indigo-600",
  totalLessons: 6,
  targetAudience: ["Seekers", "New Believers"],
  lessons: [
    {
      id: "faith-1",
      title: "Definition of Faith - The Centurion",
      description: "Understanding what faith truly means through the centurion's example. Jesus commended his great faith.",
      scripture: ["Matthew 8:5-13", "Luke 7:1-10"],
      keyPoints: [
        "Faith is trusting Jesus even when you can't see the outcome",
        "The centurion understood authority and applied it to Jesus",
        "Great faith recognizes Jesus' power over distance and circumstance"
      ],
      discussionQuestions: [
        "What does faith mean to you personally?",
        "Why was the centurion's faith considered 'great'?",
        "How does understanding authority help our faith?"
      ],
      applicationQuestions: [
        "How can you exercise greater faith this week?",
        "What barriers keep you from trusting Jesus completely?",
        "Who can you encourage in their faith today?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 32",
      duration: "45-60 minutes",
      targetAudience: ["Seekers", "New Believers"]
    },
    {
      id: "faith-2",
      title: "What Faith is Not - Little Faith",
      description: "Exploring the difference between little faith, great faith, and no faith through Jesus' interactions with His disciples.",
      scripture: ["Matthew 8:23-27", "Mark 4:36-41", "Matthew 14:23-33"],
      keyPoints: [
        "Little faith doubts when circumstances become difficult",
        "Jesus is always in control even when we can't see Him",
        "Faith grows when we keep our eyes on Jesus, not the waves"
      ],
      discussionQuestions: [
        "When have you felt like the disciples in the storm?",
        "What 'waves' are causing you to doubt right now?",
        "Why did Peter start to sink?"
      ],
      applicationQuestions: [
        "How can you keep your eyes on Jesus this week?",
        "What storm in your life needs Jesus' 'Peace, be still'?",
        "Who needs you to be their 'boat' this week?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapters 35 & 40",
      duration: "45-60 minutes",
      targetAudience: ["Seekers", "New Believers"]
    },
    {
      id: "faith-3",
      title: "Saved by Faith - The Woman with Bleeding",
      description: "The woman's faith in touching Jesus' garment brought healing. Faith that reaches out to Jesus saves.",
      scripture: ["Matthew 9:20-22", "Mark 5:25-34", "Luke 8:43-48"],
      keyPoints: [
        "Faith takes action despite obstacles and discouragement",
        "Jesus responds to the touch of faith",
        "Your faith has made you whole - not just physical healing"
      ],
      discussionQuestions: [
        "What kept the woman from giving up after 12 years?",
        "What obstacles has your faith overcome?",
        "Why did Jesus want to know who touched Him?"
      ],
      applicationQuestions: [
        "What keeps you from reaching out to Jesus?",
        "How has your faith brought healing in your life?",
        "What 'hem' of Jesus' garment do you need to touch today?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 36",
      duration: "45-60 minutes",
      targetAudience: ["Seekers", "New Believers"]
    },
    {
      id: "faith-4",
      title: "Faith in Action - The Paralytic",
      description: "Jesus saw THEIR faith - the friends who brought the paralytic. Faith is demonstrated through action for others.",
      scripture: ["Matthew 9:1-2", "Mark 2:1-5", "Luke 5:17-21"],
      keyPoints: [
        "Faith is visible through what we do for others",
        "Sometimes we need friends to bring us to Jesus",
        "Jesus sees and honors the faith of intercessors"
      ],
      discussionQuestions: [
        "What obstacles did the friends overcome to bring the paralytic?",
        "Why did Jesus heal the paralytic after forgiving his sins?",
        "Who has 'brought you to Jesus' in your life?"
      ],
      applicationQuestions: [
        "Who can you 'bring to Jesus' this week?",
        "What obstacles are you willing to overcome for someone else?",
        "How can you be a better intercessor for others?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 27",
      duration: "45-60 minutes",
      targetAudience: ["Seekers", "New Believers"]
    },
    {
      id: "faith-5",
      title: "Growing Faith - The Demon-Possessed Boy",
      description: "The father's cry - 'Lord, I believe; help my unbelief!' Faith that grows and matures through struggle.",
      scripture: ["Matthew 17:14-21", "Mark 9:14-27", "Luke 17:5-6"],
      keyPoints: [
        "Honest doubt can coexist with genuine faith",
        "Faith as small as a mustard seed can move mountains",
        "Prayer and fasting strengthen faith for difficult situations"
      ],
      discussionQuestions: [
        "Why did the father say 'help my unbelief'?",
        "What does 'if you can' tell us about the father's faith?",
        "Why couldn't the disciples cast out this demon?"
      ],
      applicationQuestions: [
        "Where do you need to say 'help my unbelief'?",
        "What mountain needs moving in your life?",
        "How can you strengthen your prayer life this week?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 47",
      duration: "45-60 minutes",
      targetAudience: ["Believers"]
    },
    {
      id: "faith-6",
      title: "The Faith of Jesus - The Crucifixion",
      description: "Jesus' ultimate act of faith - trusting the Father even unto death on the cross.",
      scripture: ["Matthew 27:32-54", "Mark 15:21-39", "Luke 23:26-49"],
      keyPoints: [
        "Jesus trusted the Father even when He felt forsaken",
        "The cross is the ultimate demonstration of faith and love",
        "Jesus' faith secured our salvation for eternity"
      ],
      discussionQuestions: [
        "What does the cross mean to you personally?",
        "Why did Jesus cry out 'My God, why have You forsaken Me?'",
        "What was the significance of the temple veil tearing?"
      ],
      applicationQuestions: [
        "How can you follow Jesus' example of trusting the Father?",
        "What sacrifice is God asking you to make?",
        "How does the cross change how you live each day?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 78",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    }
  ]
};

// NEWSTART - Wholistic Living Series
export const newstartSeries: StudySeries = {
  id: "newstart",
  title: "NEWSTART - Wholistic Living",
  description: "Jesus provides ALL the important elements that sustain life. Physical elements point to spiritual truths.",
  icon: "Activity",
  color: "from-green-600 to-emerald-600",
  totalLessons: 8,
  targetAudience: ["Seekers", "Members", "Health-Minded"],
  lessons: [
    {
      id: "ns-1",
      title: "Food / Bread - Jesus, the Bread of Life",
      description: "Physical food sustains the body; Jesus sustains the soul. As we need daily bread, we need daily Jesus.",
      scripture: ["John 6:25-41"],
      keyPoints: [
        "Jesus is the essential bread for spiritual life",
        "Physical hunger reminds us of our spiritual need",
        "Come to Jesus daily for true nourishment"
      ],
      discussionQuestions: [
        "What does 'bread of life' mean to you?",
        "How often do you 'feed' on God's Word?",
        "What satisfies your deepest hunger?"
      ],
      applicationQuestions: [
        "How can you 'eat' Jesus' words daily?",
        "What healthy food choices can you make this week?",
        "How does your physical diet affect your spiritual life?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 41 - The Crisis in Galilee",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "ns-2",
      title: "Exercise - Lord of the Talents",
      description: "Using our physical, mental, and spiritual gifts for God's glory. Exercise keeps our bodies healthy for service.",
      scripture: ["Matthew 25:14-29"],
      keyPoints: [
        "Our bodies are gifts from God to be used for Him",
        "Exercise improves physical and mental health",
        "Stewardship includes caring for our physical temple"
      ],
      discussionQuestions: [
        "What talents has God given you?",
        "How does exercise affect your spiritual energy?",
        "Why did the master praise the faithful servants?"
      ],
      applicationQuestions: [
        "How can you incorporate 20 minutes of exercise daily?",
        "What talent have you been hiding?",
        "How can you use your physical health for God's glory?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 25 - Talents",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "ns-3",
      title: "Water - The Living Water",
      description: "Water cleanses and refreshes the body. Jesus offers living water that satisfies the soul forever.",
      scripture: ["John 4:1-14"],
      keyPoints: [
        "Physical water sustains life; spiritual water brings eternal life",
        "Jesus offers living water that never runs dry",
        "Drink deeply of God's Word daily for refreshment"
      ],
      discussionQuestions: [
        "What did the Samaritan woman really need?",
        "Why was Jesus willing to cross cultural barriers?",
        "What is the 'living water' Jesus offers?"
      ],
      applicationQuestions: [
        "Are you drinking 6-8 glasses of water daily?",
        "What is the 'living water' you need today?",
        "How can you share this living water with others?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 19 - At Jacob's Well",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "ns-4",
      title: "Sunlight / Light - The Light of the World",
      description: "Physical sunlight brings health; Jesus as the Light brings spiritual sight and direction.",
      scripture: ["John 9:1-5, 35-41", "John 1:1-9"],
      keyPoints: [
        "Jesus opens blind eyes physically and spiritually",
        "Walk in the light as He is in the light",
        "Sunlight is God's natural medicine for body and soul"
      ],
      discussionQuestions: [
        "Why did the man born blind face opposition after being healed?",
        "What does it mean to be 'light of the world'?",
        "How did the Pharisees show spiritual blindness?"
      ],
      applicationQuestions: [
        "Get 15-20 minutes of morning sunlight daily",
        "What spiritual blindness needs healing in your life?",
        "How can you reflect Jesus' light this week?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 51 - The Light of Life",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "ns-5",
      title: "Temperance - The Overcomer",
      description: "Jesus overcame temptation using God's Word. We can overcome through His example and power.",
      scripture: ["Matthew 4:1-11"],
      keyPoints: [
        "Temperance is moderation in all good things",
        "Jesus used Scripture to overcome every temptation",
        "We can overcome through God's Word and Spirit"
      ],
      discussionQuestions: [
        "Why did Jesus fast for 40 days before facing temptation?",
        "How did Jesus respond to each temptation?",
        "What can we learn from Jesus' use of Scripture?"
      ],
      applicationQuestions: [
        "What areas of your life need better temperance?",
        "How can you use Scripture to fight temptation?",
        "What habits are holding you back spiritually?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 12 - The Temptation",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "ns-6",
      title: "Air / Breath - The Breath of Life",
      description: "Physical breath sustains life; the Holy Spirit gives spiritual life. Receive His peace and power.",
      scripture: ["John 20:19-23"],
      keyPoints: [
        "Deep breathing brings physical health and calm",
        "The Holy Spirit brings spiritual life and peace",
        "Jesus breathes peace into anxious and troubled hearts"
      ],
      discussionQuestions: [
        "Why were the disciples hiding behind locked doors?",
        "What did Jesus mean by 'Receive the Holy Spirit'?",
        "How does peace relate to the Holy Spirit?"
      ],
      applicationQuestions: [
        "Take time for deep breathing and fresh air daily",
        "Do you need Jesus' peace today?",
        "How can you receive the Holy Spirit's power?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 84 - Peace be unto You",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "ns-7",
      title: "Rest - The Restorer",
      description: "Physical rest restores the body. Jesus offers spiritual rest for the weary soul.",
      scripture: ["Matthew 11:28-30"],
      keyPoints: [
        "8 hours of sleep restores the body's health",
        "Jesus offers rest for your soul",
        "True rest comes from surrendering to Christ"
      ],
      discussionQuestions: [
        "What burdens are you carrying right now?",
        "Why did Jesus invite the weary to come to Him?",
        "What does 'my yoke is easy' mean?"
      ],
      applicationQuestions: [
        "Are you getting 8 hours of sleep?",
        "What burdens do you need to give to Jesus?",
        "How can you enter into God's rest this week?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 34 - The Invitation",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "ns-8",
      title: "Trust - The Way, the Truth, and the Life",
      description: "Trust in God is the foundation of all NEWSTART principles. Jesus is the way to wholeness.",
      scripture: ["John 14:5-14"],
      keyPoints: [
        "Trust in God brings peace and direction",
        "Jesus is the only way to the Father",
        "Complete trust leads to complete healing"
      ],
      discussionQuestions: [
        "Why did Thomas ask about the way?",
        "What does it mean that Jesus is 'the truth'?",
        "How does knowing Jesus help you trust the Father?"
      ],
      applicationQuestions: [
        "What areas of your life are hard to trust God with?",
        "How can you grow in trust this week?",
        "What would change if you fully trusted Jesus?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 73 - Let not your heart be troubled",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    }
  ]
};

// MARY OF BETHANY - Devotion Series
export const maryBethanySeries: StudySeries = {
  id: "mary-bethany",
  title: "Mary of Bethany",
  description: "A broken woman touched by Christ's love, responding with great love, tenacious loyalty, and perfect devotion.",
  icon: "Heart",
  color: "from-rose-600 to-pink-600",
  totalLessons: 7,
  targetAudience: ["Seekers", "Members"],
  lessons: [
    {
      id: "mary-1",
      title: "Adultery in the Temple - Grace & Repentance",
      description: "The woman caught in adultery experiences Jesus' mercy and is called to a new life.",
      scripture: ["John 8:2-11"],
      keyPoints: [
        "Jesus offers grace and a second chance to everyone",
        "True repentance leads to genuine transformation",
        "We are called to extend mercy as we've received it"
      ],
      discussionQuestions: [
        "Why did Jesus write on the ground?",
        "What does 'go and sin no more' mean for us?",
        "How does this story show both justice and mercy?"
      ],
      applicationQuestions: [
        "How has Jesus shown you mercy?",
        "Who do you need to extend grace to?",
        "What does true repentance look like in your life?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 50",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "mary-2",
      title: "Praying for the Dead - The State of the Dead",
      description: "The death of Lazarus teaches about death as sleep and the blessed hope of resurrection.",
      scripture: ["John 11:1-43"],
      keyPoints: [
        "Death is like a sleep until the resurrection morning",
        "Jesus has power over death itself",
        "Our hope is in the resurrection, not in the state of the dead"
      ],
      discussionQuestions: [
        "Why did Jesus wait before going to Lazarus?",
        "What did Jesus mean by 'Lazarus sleeps'?",
        "How did Martha and Mary show faith despite grief?"
      ],
      applicationQuestions: [
        "How does understanding death as sleep change your perspective?",
        "What comfort does Jesus' resurrection bring?",
        "How can you share this hope with someone grieving?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 58",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "mary-3",
      title: "Martha's Distractions - The Better Part",
      description: "Martha was distracted by much serving; Mary chose the better part at Jesus' feet.",
      scripture: ["Luke 10:38-42"],
      keyPoints: [
        "Being busy for God can distract from being with God",
        "Daily devotion is essential for spiritual life",
        "Choose the better part - sit at Jesus' feet"
      ],
      discussionQuestions: [
        "Was Martha's service wrong? Why or why not?",
        "What was the 'one thing' that was needed?",
        "How can we balance service and devotion?"
      ],
      applicationQuestions: [
        "Are you a Martha or a Mary?",
        "How can you prioritize time with Jesus daily?",
        "What distractions keep you from sitting at His feet?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 58",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "mary-4",
      title: "Simon's Feast - Total Surrender",
      description: "Mary anoints Jesus with expensive perfume - a demonstration of total devotion and sacrifice.",
      scripture: ["Matthew 26:6-13", "Mark 14:3-9", "John 12:1-8"],
      keyPoints: [
        "True devotion to Jesus is costly",
        "What we give to Jesus is never wasted",
        "Total surrender leads to total transformation"
      ],
      discussionQuestions: [
        "Why was the perfume worth a year's wages?",
        "Why did Judas object to Mary's act?",
        "What did Jesus mean by 'wherever the gospel is preached'?"
      ],
      applicationQuestions: [
        "What 'expensive perfume' are you holding back?",
        "What would total surrender look like for you?",
        "How can you show extravagant love to Jesus this week?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 62",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "mary-5",
      title: "At the Cross - The Power of the Cross",
      description: "Mary stood at the cross when others fled. The cross changes everything.",
      scripture: ["Matthew 27:35-56", "John 19:18-37"],
      keyPoints: [
        "The cross demonstrates God's unconditional love",
        "Standing with Jesus may cost everything",
        "The cross is the power of salvation"
      ],
      discussionQuestions: [
        "Why did Mary and the other women stay at the cross?",
        "What does the cross teach us about suffering?",
        "How did the centurion respond to Jesus' death?"
      ],
      applicationQuestions: [
        "What does the cross mean to you personally?",
        "Are you willing to stand with Jesus when it's hard?",
        "How does the cross change how you live?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapters 78-79",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "mary-6",
      title: "At the Tomb - The Sabbath Rest",
      description: "Jesus rested in the tomb on Sabbath - the ultimate rest and plan of salvation.",
      scripture: ["Matthew 27:57-61", "Mark 15:42-47", "Luke 23:50-56"],
      keyPoints: [
        "The Sabbath points to rest in Jesus",
        "Dead in sin - we need resurrection",
        "The plan of salvation unfolds at cross and empty tomb"
      ],
      discussionQuestions: [
        "Why did Joseph of Arimathea request Jesus' body?",
        "What does the Sabbath rest represent?",
        "How does the tomb connect to our spiritual condition?"
      ],
      applicationQuestions: [
        "How does the Sabbath connect to salvation?",
        "What does it mean to 'rest' in Jesus?",
        "How can you honor the Sabbath this week?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 80",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    },
    {
      id: "mary-7",
      title: "The Resurrection - Witnessing",
      description: "Mary was the first to see the risen Jesus and the first to share the good news.",
      scripture: ["Matthew 28:1-7", "John 20:1-18"],
      keyPoints: [
        "Jesus is alive! He has risen from the dead",
        "Witnesses are called to share the good news",
        "Mary's devotion led to her being the first messenger"
      ],
      discussionQuestions: [
        "Why was Mary the first to see the risen Jesus?",
        "What did Mary tell the disciples?",
        "How does the resurrection change everything?"
      ],
      applicationQuestions: [
        "Who needs to hear about the risen Jesus from you?",
        "How has the resurrection changed your life?",
        "What holds you back from sharing your faith?"
      ],
      spiritOfProphecyRef: "Desire of Ages, Chapter 82",
      duration: "45-60 minutes",
      targetAudience: ["All"]
    }
  ]
};

// Export all series
export const allStudySeries: StudySeries[] = [
  faithSeries,
  newstartSeries,
  maryBethanySeries
];

export const getStudySeries = (id: string): StudySeries | undefined => {
  return allStudySeries.find(series => series.id === id);
};

export const getLesson = (seriesId: string, lessonId: string): BibleStudy | undefined => {
  const series = getStudySeries(seriesId);
  return series?.lessons.find(lesson => lesson.id === lessonId);
};
