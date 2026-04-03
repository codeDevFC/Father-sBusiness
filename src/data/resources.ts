export interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  type: 'PDF' | 'DOCX' | 'XLSX' | 'LINK' | 'VIDEO';
  pages?: number;
  url: string;
  icon: string;
  downloadable: boolean;
  featured?: boolean;
}

export interface ResourceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  resources: Resource[];
}

export const resourceCategories: ResourceCategory[] = [
  {
    id: "leadership",
    name: "Leadership & Administration",
    description: "Resources for Care Group leaders and church administrators",
    icon: "Users",
    color: "from-blue-600 to-blue-500",
    resources: [
      {
        id: "leader-manual",
        title: "CARE Group Leader Manual",
        description: "Complete guide for group leaders covering all aspects of Care Group ministry",
        category: "leadership",
        type: "PDF",
        pages: 85,
        url: "/resources/leader-manual.pdf",
        icon: "BookOpen",
        downloadable: true,
        featured: true
      },
      {
        id: "weekly-report",
        title: "Weekly Report Template",
        description: "Track attendance, prayer requests, and group activities",
        category: "leadership",
        type: "DOCX",
        pages: 2,
        url: "/resources/weekly-report.docx",
        icon: "FileText",
        downloadable: true
      },
      {
        id: "quarterly-planning",
        title: "Quarterly Planning Guide",
        description: "Plan meetings, outreach events, and evangelism activities",
        category: "leadership",
        type: "PDF",
        pages: 24,
        url: "/resources/quarterly-planning.pdf",
        icon: "Calendar",
        downloadable: true
      },
      {
        id: "core-team-roles",
        title: "Core Team Responsibilities",
        description: "Roles and expectations for Care Group core team members",
        category: "leadership",
        type: "DOCX",
        pages: 8,
        url: "/resources/core-team-roles.docx",
        icon: "Users",
        downloadable: true
      }
    ]
  },
  {
    id: "discipleship",
    name: "Discipleship & Growth",
    description: "Resources for spiritual growth and discipleship training",
    icon: "TrendingUp",
    color: "from-green-600 to-emerald-600",
    resources: [
      {
        id: "one-on-one-guide",
        title: "One-on-One Discipleship Guide",
        description: "Mentorship framework for discipling new believers",
        category: "discipleship",
        type: "PDF",
        pages: 42,
        url: "/resources/discipleship-guide.pdf",
        icon: "Users",
        downloadable: true,
        featured: true
      },
      {
        id: "new-believer-followup",
        title: "New Believer Follow-up Plan",
        description: "First 30 days plan for new converts",
        category: "discipleship",
        type: "PDF",
        pages: 18,
        url: "/resources/new-believer-followup.pdf",
        icon: "UserPlus",
        downloadable: true
      },
      {
        id: "spiritual-assessment",
        title: "Spiritual Growth Assessment",
        description: "Evaluate your walk with God and identify growth areas",
        category: "discipleship",
        type: "DOCX",
        pages: 6,
        url: "/resources/spiritual-assessment.docx",
        icon: "Target",
        downloadable: true
      },
      {
        id: "bible-reading-plans",
        title: "Bible Reading Plans",
        description: "Daily reading schedules for spiritual growth",
        category: "discipleship",
        type: "PDF",
        pages: 24,
        url: "/resources/bible-reading-plans.pdf",
        icon: "BookOpen",
        downloadable: true
      }
    ]
  },
  {
    id: "worship-prayer",
    name: "Worship & Prayer",
    description: "Resources for worship, prayer meetings, and spiritual disciplines",
    icon: "Heart",
    color: "from-rose-600 to-pink-600",
    resources: [
      {
        id: "prayer-meeting-guide",
        title: "Prayer Meeting Guide",
        description: "Structure and ideas for effective prayer meetings",
        category: "worship-prayer",
        type: "PDF",
        pages: 28,
        url: "/resources/prayer-meeting-guide.pdf",
        icon: "Heart",
        downloadable: true
      },
      {
        id: "songbook",
        title: "Songbook Collection",
        description: "Hymns and praise songs for worship",
        category: "worship-prayer",
        type: "PDF",
        pages: 120,
        url: "/resources/songbook.pdf",
        icon: "Music",
        downloadable: true
      },
      {
        id: "intercessory-prayer",
        title: "Intercessory Prayer Manual",
        description: "Guide to praying effectively for others",
        category: "worship-prayer",
        type: "PDF",
        pages: 36,
        url: "/resources/intercessory-prayer.pdf",
        icon: "Heart",
        downloadable: true
      },
      {
        id: "fasting-guide",
        title: "Fasting Guide",
        description: "Biblical principles and practical tips for fasting",
        category: "worship-prayer",
        type: "PDF",
        pages: 16,
        url: "/resources/fasting-guide.pdf",
        icon: "Activity",
        downloadable: true
      }
    ]
  },
  {
    id: "outreach-evangelism",
    name: "Outreach & Evangelism",
    description: "Resources for evangelism, outreach events, and soul-winning",
    icon: "Target",
    color: "from-amber-600 to-orange-600",
    resources: [
      {
        id: "soul-winning-strategies",
        title: "Soul Winning Strategies",
        description: "Effective evangelism methods and outreach techniques",
        category: "outreach-evangelism",
        type: "PDF",
        pages: 52,
        url: "/resources/soul-winning-strategies.pdf",
        icon: "Target",
        downloadable: true,
        featured: true
      },
      {
        id: "invitation-cards",
        title: "Bible Study Invitation Cards",
        description: "Printable invitation cards for Bible studies",
        category: "outreach-evangelism",
        type: "PDF",
        pages: 8,
        url: "/resources/invitation-cards.pdf",
        icon: "Mail",
        downloadable: true
      },
      {
        id: "outreach-ideas",
        title: "Community Outreach Ideas",
        description: "50+ creative ideas to connect with your community",
        category: "outreach-evangelism",
        type: "PDF",
        pages: 24,
        url: "/resources/outreach-ideas.pdf",
        icon: "Users",
        downloadable: true
      },
      {
        id: "testimony-guide",
        title: "Testimony Sharing Guide",
        description: "How to share your faith story effectively",
        category: "outreach-evangelism",
        type: "PDF",
        pages: 12,
        url: "/resources/testimony-guide.pdf",
        icon: "MessageCircle",
        downloadable: true
      }
    ]
  },
  {
    id: "health-wellness",
    name: "Health & Wellness",
    description: "Resources for physical, mental, and spiritual health",
    icon: "Activity",
    color: "from-emerald-600 to-green-600",
    resources: [
      {
        id: "biblical-health",
        title: "Biblical Health Principles",
        description: "NEWSTART lifestyle guide for optimal health",
        category: "health-wellness",
        type: "PDF",
        pages: 68,
        url: "/resources/biblical-health.pdf",
        icon: "Heart",
        downloadable: true,
        featured: true
      },
      {
        id: "healthy-recipes",
        title: "Healthy Recipes Collection",
        description: "Plant-based meal ideas for your Care Group",
        category: "health-wellness",
        type: "PDF",
        pages: 52,
        url: "/resources/healthy-recipes.pdf",
        icon: "Utensils",
        downloadable: true
      },
      {
        id: "stress-management",
        title: "Stress Management Guide",
        description: "Finding peace in God during difficult times",
        category: "health-wellness",
        type: "PDF",
        pages: 28,
        url: "/resources/stress-management.pdf",
        icon: "Activity",
        downloadable: true
      }
    ]
  },
  {
    id: "family-relationships",
    name: "Family & Relationships",
    description: "Resources for families, marriage, and relationships",
    icon: "Heart",
    color: "from-purple-600 to-violet-600",
    resources: [
      {
        id: "family-worship",
        title: "Family Worship Guide",
        description: "Daily devotion ideas for families",
        category: "family-relationships",
        type: "PDF",
        pages: 36,
        url: "/resources/family-worship.pdf",
        icon: "Home",
        downloadable: true
      },
      {
        id: "parenting-tips",
        title: "Parenting Tips",
        description: "Raising godly children in today's world",
        category: "family-relationships",
        type: "PDF",
        pages: 48,
        url: "/resources/parenting-tips.pdf",
        icon: "Users",
        downloadable: true
      },
      {
        id: "marriage-enrichment",
        title: "Marriage Enrichment",
        description: "Strengthening your marriage relationship",
        category: "family-relationships",
        type: "PDF",
        pages: 32,
        url: "/resources/marriage-enrichment.pdf",
        icon: "Heart",
        downloadable: true
      }
    ]
  },
  {
    id: "templates",
    name: "Quick Tips & Templates",
    description: "Ready-to-use templates for Care Group administration",
    icon: "ClipboardList",
    color: "from-orange-600 to-amber-600",
    resources: [
      {
        id: "meeting-agenda",
        title: "Meeting Agenda Template",
        description: "30-minute leadership meeting structure",
        category: "templates",
        type: "DOCX",
        pages: 2,
        url: "/resources/meeting-agenda.docx",
        icon: "Calendar",
        downloadable: true
      },
      {
        id: "prayer-form",
        title: "Prayer Request Form",
        description: "Collect and track prayer needs",
        category: "templates",
        type: "DOCX",
        pages: 1,
        url: "/resources/prayer-form.docx",
        icon: "Heart",
        downloadable: true
      },
      {
        id: "attendance-tracker",
        title: "Attendance Tracker",
        description: "Monthly attendance sheet for Care Groups",
        category: "templates",
        type: "XLSX",
        pages: 1,
        url: "/resources/attendance-tracker.xlsx",
        icon: "Calendar",
        downloadable: true
      },
      {
        id: "member-registration",
        title: "New Member Registration Form",
        description: "Information collection form for new members",
        category: "templates",
        type: "DOCX",
        pages: 3,
        url: "/resources/member-registration.docx",
        icon: "UserPlus",
        downloadable: true
      }
    ]
  }
];
