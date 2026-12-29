import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/react";
import { IconBolt, IconChart, IconClock, IconCode, IconDoc, IconGrid, IconLetter, IconPlan, IconPulse, IconTarget } from "../components/icons";
import { EmptyState, ErrorBanner, PageHeader, PageLoader, PanelHead } from "../components/ui";
import UsageChart from "../components/UsageChart";

// Helper to map feature names to icons
const getFeatureStyle = (featureName) => {
  const styles = {
    "Resume Analyzer": { icon: IconDoc },
    "Cover Letter Generator": { icon: IconLetter },
    "Job Fit Analyzer": { icon: IconTarget },
    "Project Bullet Generator": { icon: IconCode },
    resume_analyzer: { icon: IconDoc },
    cover_letter: { icon: IconLetter },
    job_fit: { icon: IconTarget },
    project_bullets: { icon: IconCode },
  };
  return styles[featureName] || { icon: IconPulse };
};

// Helper to format raw feature keys if needed (e.g. "resume_analyzer" -> "Resume Analyzer")
const formatFeature = (key) => {
  const map = {
    resume_analyzer: "Resume Analyzer",
    cover_letter: "Cover Letter",
    job_fit: "Job Fit",
    project_bullets: "Bullets",
  };
  // Fallback: Capitalize first letter if not in map
  return map[key] || key.charAt(0).toUpperCase() + key.slice(1);
};

export default function Dashboard() {
  const [activities, setActivities] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [stats, setStats] = useState({
    totalAnalyses: 0,
    creditsRemaining: 0,
    planType: "Free Tier",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { getToken, isLoaded } = useAuth();


  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const token = await getToken();
      if (!token) throw new Error("Please sign in again.");

      const headers = { Authorization: `Bearer ${token}` };
      const BASE_URL = import.meta.env.VITE_API_URL;

      console.log(`Fetching data from: ${BASE_URL}`);

      const [activitiesResult, creditsResult, planResult] =
        await Promise.allSettled([
          axios.get(`${BASE_URL}/api/activities`, { headers }),
          axios.get(`${BASE_URL}/api/user/credits`, { headers }),
          axios.get(`${BASE_URL}/api/subscription`, { headers }), // ⭐ NEW
        ]);
      if ([activitiesResult,creditsResult,planResult].some(result => result.status === 'rejected')) setError('Some data could not be loaded. Displayed totals may be incomplete. Please retry.');


      /* Activities */
      let activityData = [];
      if (activitiesResult.status === "fulfilled") {
        activityData = activitiesResult.value.data.data || [];
        setActivities(activityData);
      }

      /* Credits */
      let realCredits = 0;
      if (creditsResult.status === "fulfilled") {
        realCredits = creditsResult.value.data.data?.credits_remaining || 0;
      }

      /* Plan */
      let realPlan = "Free Tier";

      if (planResult.status === "fulfilled") {
        realPlan = planResult.value.data.data?.plan_type || "free";
      }

      /* Chart */
      const featureStats = activityData.reduce((acc, activity) => {
        acc[activity.feature] = (acc[activity.feature] || 0) + 1;
        return acc;
      }, {});

      const formattedChartData = Object.keys(featureStats).map((f) => ({
        feature: formatFeature(f),
        usage: featureStats[f],
      }));

      setChartData(formattedChartData);

      const formatPlan = (plan) => {
        const map = {
          free: "Free Tier",
          pro: "Pro Plan",
          premium: "Premium Plan",
        };

        return map[plan] || "Free Tier";
      };

      /* Stats (REAL DATA ⭐) */
      setStats({
        totalAnalyses: activityData.length,
        creditsRemaining: realCredits,
        planType: formatPlan(realPlan), // ⭐ DYNAMIC
      });
    } catch (err) {
      setError("Could not load your data. Please retry.");
      console.error("Dashboard Error:", err);
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => {
    if (isLoaded) {
      fetchDashboardData();
    }
  }, [isLoaded, fetchDashboardData]);

  if (loading) {
    return <PageLoader>Loading your dashboard...</PageLoader>;
  }

  return (
    <div className="app-page">
      <PageHeader index="01" section="Overview" icon={IconGrid} title="Dashboard" description="Welcome back! Here's an overview of your career optimization." />
      {error && <ErrorBanner onRetry={fetchDashboardData}>{error}</ErrorBanner>}

      <div className="dash">
        <section className="dash__balance band">
          <p className="label"><IconBolt size={18} />Credits Left</p>
          <h2 className="figure figure--xl">{stats.creditsRemaining}</h2>
          <dl className="dash__facts">
            <div><dt className="label"><IconPulse size={16} />Total Activities</dt><dd>{stats.totalAnalyses}</dd></div>
            <div><dt className="label"><IconPlan size={16} />Current Plan</dt><dd>{stats.planType}</dd></div>
          </dl>
        </section>

        <section className="panel dash__chart">
          <PanelHead title="Feature Usage" icon={IconChart} />
          <div className="panel__body">
            {chartData.length === 0
              ? <EmptyState icon={IconChart}>Your feature usage will appear here.</EmptyState>
              : <div className="chart-box"><UsageChart data={chartData} xKey="feature" yKey="usage" horizontal /></div>}
          </div>
        </section>

        <section className="panel dash__log">
          <PanelHead title="Recent Activity" icon={IconClock} />
          {activities.length > 0 ? (
            <ol className="log">
              {activities.slice(0, 5).map((activity) => {
                const { icon: Icon } = getFeatureStyle(activity.feature);
                return (
                  <li key={activity.id} className="log__row">
                    <span className="log__time">
                      {new Date(activity.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </span>
                    <span className="log__name"><Icon size={20} />{formatFeature(activity.feature)}</span>
                    <span className="log__cost">-{activity.credits_used} credits</span>
                  </li>
                );
              })}
            </ol>
          ) : (
            <div className="panel__body"><EmptyState icon={IconPulse}>No activity yet.</EmptyState></div>
          )}
        </section>
      </div>
    </div>
  );
}
