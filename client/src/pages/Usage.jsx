import { Link } from 'react-router-dom';
import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/react";
import { IconArrowRight, IconBolt, IconChart, IconClock, IconCode, IconDoc, IconLetter, IconPulse, IconTarget, IconTrend } from "../components/icons";
import { EmptyState, ErrorBanner, Meter, PageHeader, PageLoader, PanelHead } from "../components/ui";
import UsageChart from "../components/UsageChart";

// Shortens ISO timestamps on the chart axis; other labels pass through.
const formatDay = (value) => (/^\d{4}-\d{2}-\d{2}/.test(String(value)) ? new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : value);

// Helper to format feature names (e.g. "resume_analyzer" -> "Resume Analyzer")
const formatFeature = (key) => {
  if (!key) return "Unknown";
  const map = {
    "resume_analyzer": "Resume Analyzer",
    "cover_letter": "Cover Letter",
    "job_fit": "Job Fit Analysis",
    "project_bullets": "Project Bullets",
  };
  return map[key] || key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

// Helper to map feature icons
const getFeatureIcon = (feature) => {
  const map = {
    "resume_analyzer": IconDoc,
    "cover_letter": IconLetter,
    "job_fit": IconTarget,
    "project_bullets": IconCode,
  };
  return map[feature] || IconPulse;
};

export default function Usage() {
  const { getToken, isLoaded } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // State for all data
  const [analytics, setAnalytics] = useState({
    totalCreditsUsed: 0,
    featureBreakdown: [],
    dailyUsage: [],
  });
  const [creditsRemaining, setCreditsRemaining] = useState(0);
  const [recentActivity, setRecentActivity] = useState([]);

  const fetchUsageData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const token = await getToken();
      if (!token) throw new Error("Please sign in again.");

      const headers = { Authorization: `Bearer ${token}` };
      const BASE_URL = import.meta.env.VITE_API_URL;

      // Parallel Fetch: Analytics, Credits, and Activities
      const [analyticsRes, creditsRes, activitiesRes] = await Promise.allSettled([
        axios.get(`${BASE_URL}/api/analytics`, { headers }),     // Your new endpoint
        axios.get(`${BASE_URL}/api/user/credits`, { headers }),  // To get exact remaining balance
        axios.get(`${BASE_URL}/api/activities`, { headers })     // For the history table
      ]);
      if ([analyticsRes,creditsRes,activitiesRes].some(result => result.status === 'rejected')) setError('Some data could not be loaded. Displayed totals may be incomplete. Please retry.');


      // 1. Process Analytics
      if (analyticsRes.status === 'fulfilled') {
        setAnalytics(analyticsRes.value.data.data || {
          totalCreditsUsed: 0,
          featureBreakdown: [],
          dailyUsage: []
        });
      }

      // 2. Process Credits
      if (creditsRes.status === 'fulfilled') {
        setCreditsRemaining(creditsRes.value.data.data?.credits_remaining || 0);
      }

      // 3. Process Recent Activity
      if (activitiesRes.status === 'fulfilled') {
        setRecentActivity(activitiesRes.value.data.data || []);
      }

    } catch (err) {
      setError("Could not load your data. Please retry.");
      console.error("Usage fetch failed", err);
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => {
    if (isLoaded) fetchUsageData();
  }, [isLoaded, fetchUsageData]);

  // Derived Stats: Most Expensive Feature
  const mostExpensive = analytics.featureBreakdown?.reduce((max, item) => 
    (item.credits_spent > (max?.credits_spent || 0) ? item : max), 
    null
  );

  if (loading) {
    return <PageLoader>Loading your usage...</PageLoader>;
  }

  return (
    <div className="app-page">
      <PageHeader index="06" section="Account" icon={IconChart} title="Usage & Analytics" description="Track your credit consumption and spending trends.">
        <Link to="/app/pricing" className="btn btn--primary">Upgrade Plan<IconArrowRight size={18} /></Link>
      </PageHeader>
      {error && <ErrorBanner onRetry={fetchUsageData}>{error}</ErrorBanner>}

      <dl className="ledger-strip">
        <div className="ledger-strip__lead">
          <dt className="label">Available Balance</dt>
          <dd className="figure">{creditsRemaining}</dd>
          <dd className="ledger-strip__sub">Refreshes monthly</dd>
        </div>
        <div>
          <dt className="label"><IconBolt size={16} />Total Credits Consumed</dt>
          <dd className="figure">{analytics.totalCreditsUsed}</dd>
          <dd className="ledger-strip__sub"><IconTrend size={14} />Lifetime usage</dd>
        </div>
        <div>
          <dt className="label"><IconTrend size={16} />Top Spending Feature</dt>
          <dd className="figure figure--text">{mostExpensive ? formatFeature(mostExpensive.feature) : "N/A"}</dd>
          {mostExpensive && <dd className="ledger-strip__sub"><IconTrend size={14} />{mostExpensive.credits_spent} credits used total</dd>}
        </div>
      </dl>

      <section className="panel">
        <PanelHead title="Daily Spending Trend" icon={IconChart} />
        <div className="panel__body">
          {analytics.dailyUsage && analytics.dailyUsage.length > 0 ? (
            <div className="chart-box"><UsageChart data={analytics.dailyUsage} xKey="date" yKey="credits_spent" formatX={formatDay} /></div>
          ) : (
            <EmptyState icon={IconChart}>No daily activity recorded yet.</EmptyState>
          )}
        </div>
      </section>

      <div className="usage-split">
        <section className="panel">
          <PanelHead title="Recent Transactions" icon={IconClock} />
          <table className="ledger">
            <thead>
              <tr><th scope="col">Feature</th><th scope="col">Date</th><th scope="col" className="num">Cost</th></tr>
            </thead>
            <tbody>
              {recentActivity.length === 0 && <tr><td colSpan={3} className="ledger__empty">No transactions yet. Your AI activity will appear here.</td></tr>}
              {recentActivity.slice(0, 5).map((item, idx) => (
                <tr key={idx}>
                  <td className="ledger__name">{formatFeature(item.feature)}</td>
                  <td className="ledger__date">{new Date(item.created_at).toLocaleDateString()}</td>
                  <td className="num ledger__cost">-{item.credits_used}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="panel">
          <PanelHead title="Usage Breakdown" icon={IconPulse} />
          <div className="panel__body form-stack">
            {analytics.featureBreakdown && analytics.featureBreakdown.length > 0 ? (
              analytics.featureBreakdown.map((item, idx) => {
                const Icon = getFeatureIcon(item.feature);
                const percent = analytics.totalCreditsUsed > 0
                  ? Math.round((item.credits_spent / analytics.totalCreditsUsed) * 100)
                  : 0;
                return (
                  <div key={idx} className="share">
                    <div className="share__row">
                      <span className="share__name"><Icon size={16} />{formatFeature(item.feature)}</span>
                      <span className="share__value">{item.credits_spent} credits</span>
                    </div>
                    <Meter value={percent} />
                  </div>
                );
              })
            ) : (
              <EmptyState icon={IconPulse}>No usage data available yet.</EmptyState>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
