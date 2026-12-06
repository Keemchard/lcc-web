"use client";

import { FC, useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { orgChartTiers, OrgTier, OrgMember } from "@/constants/orgChart";
import styles from "./OrgChart.module.scss";

export const OrgChart: FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<string>("all");

  const filteredGroups =
    selectedGroup === "all"
      ? orgChartTiers
      : orgChartTiers.filter((group) => group.id === selectedGroup);

  const getCategoryClass = (category: OrgTier["category"]) => {
    switch (category) {
      case "leadership":
        return styles.categoryLeadership;
      case "equipping":
        return styles.categoryEquipping;
      case "administration":
        return styles.categoryAdministration;
      case "fellowship":
        return styles.categoryFellowship;
      default:
        return "";
    }
  };

  const getGridColsClass = (memberCount: number) => {
    if (memberCount >= 5) return styles.cols5;
    if (memberCount === 4) return styles.cols4;
    return styles.cols3;
  };

  return (
    <div className={styles.orgWrapper}>
      {/* Responsive Filter Navigation */}
      <div className={styles.filterContainer}>
        <div
          className={styles.filterList}
          role="tablist"
          aria-label="Filter church departments"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedGroup === "all"}
            className={`${styles.filterBtn} ${
              selectedGroup === "all" ? styles.active : ""
            }`}
            onClick={() => setSelectedGroup("all")}
          >
            All
          </button>
          {orgChartTiers.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selectedGroup === group.id}
              className={`${styles.filterBtn} ${
                selectedGroup === group.id ? styles.active : ""
              }`}
              onClick={() => setSelectedGroup(group.id)}
            >
              {group.title}
            </button>
          ))}
        </div>
      </div>

      {/* Sections Container */}
      <div className={styles.treeContainer}>
        {filteredGroups.map((group) => {
          const categoryClass = getCategoryClass(group.category);
          const gridColsClass = getGridColsClass(group.members.length);

          return (
            <div
              key={group.id}
              className={`${styles.tierBlock} ${categoryClass}`}
            >
              {/* Section Header */}
              <div className={styles.tierHeader}>
                <h3 className={styles.tierTitle}>{group.title}</h3>
                <p className={styles.tierSubtitle}>{group.subtitle}</p>
              </div>

              {/* Member Cards Grid */}
              <div className={styles.branchWrapper}>
                <div className={`${styles.membersGrid} ${gridColsClass}`}>
                  {group.members.map((member: OrgMember) => (
                    <div key={member.id} className={styles.memberCard}>
                      <div className={styles.cardTopAccent} />
                      <div className={styles.cardBody}>
                        {/* Photo placeholder or real photo */}
                        <div className={styles.photoContainer}>
                          {member.image ? (
                            <Image
                              src={member.image}
                              alt={member.name}
                              width={88}
                              height={88}
                              className={styles.photoImage}
                            />
                          ) : (
                            <div
                              className={styles.photoPlaceholder}
                              title={`${member.name} photo placeholder`}
                            >
                              <span className={styles.initials}>
                                {member.initials}
                              </span>
                              <div className={styles.photoBadge}>
                                <FontAwesomeIcon icon={faCamera} />
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Name & Titles */}
                        <h4 className={styles.memberName}>{member.name}</h4>
                        <span className={styles.roleBadge}>{member.role}</span>
                        {member.subRole && (
                          <p className={styles.subRole}>{member.subRole}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrgChart;
