export interface OrgMember {
  id: string;
  name: string;
  role: string;
  subRole?: string;
  initials: string;
  image?: string;
}

export interface OrgTier {
  id: string;
  title: string;
  subtitle: string;
  category: "leadership" | "equipping" | "administration" | "fellowship";
  members: OrgMember[];
}

export const orgChartTiers: OrgTier[] = [
  {
    id: "pastors-and-elders",
    title: "Pastors & Elders",
    subtitle:
      "Spiritual oversight, biblical preaching, and shepherding the flock",
    category: "leadership",
    members: [
      {
        id: "ptr-raffy",
        name: "Ptr. Raffy",
        role: "Lead Pastor",
        subRole: "Lead Pastor of Equipping / Edifying",
        initials: "PR",
        image: "",
      },
      {
        id: "ptr-robert",
        name: "Ptr. Robert",
        role: "Assoc. Pastor",
        subRole: "Lead Pastor of Going",
        initials: "PR",
        image: "",
      },
      {
        id: "elder-jaime",
        name: "Elder Jaime",
        role: "Chairman",
        // subRole: "Elder of Caring",
        initials: "EJ",
        image: "",
      },
      {
        id: "elder-jimel",
        name: "Elder Jimel",
        role: "Vice Chairman",
        // subRole: "Elder of Admin & Finance",
        initials: "EJ",
        image: "",
      },
    ],
  },
  {
    id: "deacons-equipping",
    title: "Deacons",
    subtitle: "Board of Equipping & Edifying",
    category: "equipping",
    members: [
      {
        id: "bro-jeff",
        name: "Bro. Jeff",
        role: "Sunday School Director",
        initials: "BJ",
        image: "",
      },
      {
        id: "bro-keemchard",
        name: "Bro. Keemchard",
        role: "Training Director",
        initials: "BK",
        image: "",
      },
      {
        id: "sis-millet",
        name: "Sis. Millet",
        role: "Membership Head",
        initials: "SM",
        image: "",
      },
      {
        id: "sis-grace",
        name: "Sis. Grace",
        role: "Fellowship Head",
        initials: "SG",
        image: "",
      },
      {
        id: "sis-andrea",
        name: "Sis. Andrea",
        role: "Worship Coordinator",
        initials: "SA",
        image: "",
      },
    ],
  },
  {
    id: "admin-and-finance",
    title: "Board of Administration and Finance",
    subtitle: "Stewardship of church resources, facilities, and records",
    category: "administration",
    members: [
      {
        id: "sis-glenda",
        name: "Sis. Glenda",
        role: "Treasurer",
        initials: "SG",
        image: "",
      },
      {
        id: "sis-marites",
        name: "Sis. Marites",
        role: "Property Custodian",
        initials: "SM",
        image: "",
      },
      {
        id: "sis-carla",
        name: "Sis. Carla",
        role: "Finance Secretary",
        initials: "SC",
        image: "",
      },
    ],
  },
  {
    id: "fellowship-heads",
    title: "Fellowship Heads",
    subtitle: "Leading specialized community life and age-group discipleship",
    category: "fellowship",
    members: [
      {
        id: "bro-jexter",
        name: "Bro. Jexter",
        role: "Men's Ministry",
        initials: "BJ",
        image: "",
      },
      {
        id: "sis-famie",
        name: "Sis. Famie",
        role: "Women's Ministry",
        initials: "SF",
        image: "",
      },
      {
        id: "sis-hannah",
        name: "Sis. Hannah",
        role: "Youth Ministry",
        initials: "SH",
        image: "",
      },
      {
        id: "bro-aljur",
        name: "Bro. Aljur",
        role: "Youth Ministry",
        initials: "BA",
        image: "",
      },
      {
        id: "sis-jurgen",
        name: "Sis. Jurgen",
        role: "Youth Ministry",
        initials: "SJ",
        image: "",
      },
    ],
  },
];
