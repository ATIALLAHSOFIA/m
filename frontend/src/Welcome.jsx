import { usePreferences } from './Preferences.jsx';
import React from 'react';
import {CirclePlay, ArrowDownLeft, ArrowRight, ArrowUpRight, Wallet, PieChart, Target, Check, TrendingUp} from 'lucide-react';

function welcomeContent(tr) {
const features = [
  {Icon:Wallet, title:tr("Track every transaction"), copy:tr("Record income and expenses and find exactly where your money goes.")},
  {Icon:PieChart, title:tr("Budget with confidence"), copy:tr("Set monthly limits by category and see your progress as you spend.")},
  {Icon:Target, title:tr("Make saving a habit"), copy:tr("Set savings goals and keep your next big milestone in sight.")}
];

const questions = [
  [tr("Is Moneta a bank?"), tr("No. Moneta is a personal finance tracker. It does not hold or transfer money.")],
  [tr("How do monthly budgets work?"), tr("Set a spending limit for an expense category and month. As you record expenses, Moneta shows how much of that budget you have used.")],
  [tr("Can I export my transactions?"), tr("Yes. You can export your selected month or filtered transaction records as a CSV file.")],
  [tr("Can I manage my account?"), tr("Yes. Settings lets you change your display name, appearance, balance privacy and password.")],
  [tr("How do I get started?"), tr("Create an account, add your income and expenses, and the dashboard will show your own financial overview.")]
];

return {features, questions};
}

function DashboardPreview(){
  const {tr,lang}=usePreferences();
  
  const months = Array.from({length:6},(_,i)=>new Date(2026,i,1).toLocaleString(lang,{month:'short'}));
  const income = [55, 70, 60, 84, 72, 95];
  const expenses = [36, 46, 40, 54, 44, 55];
  return <div className="welcome-preview" aria-label={tr("Illustrative dashboard preview with sample figures")}>
    <div className="welcome-preview-top"><span className="welcome-preview-brand"><Wallet size={17}/> Moneta</span><span className="welcome-preview-label">{tr("Illustrative preview")}</span></div>
    <div className="welcome-preview-heading"><div><small>{tr("Overview")}</small><h3>{tr("Your monthly snapshot")}</h3></div><span className="welcome-preview-date">{tr("June")}</span></div>
    <div className="welcome-preview-stats">
      <div className="welcome-preview-balance"><small>{tr("Total balance")}</small><strong>$4,280.00</strong><span><TrendingUp size={14}/> {tr("Example balance")}</span></div>
      <div><small><ArrowDownLeft size={13}/> {tr("Income")}</small><strong>$3,600</strong><span>{tr("Recorded this month")}</span></div>
      <div><small><ArrowUpRight size={13}/> {tr("Expenses")}</small><strong>$1,820</strong><span>{tr("Recorded this month")}</span></div>
    </div>
    <div className="welcome-preview-body">
      <div className="welcome-preview-chart"><div className="welcome-preview-title"><strong>{tr("Cash flow")}</strong><span>{tr("Last 6 months")}</span></div><div className="welcome-bars" aria-hidden="true">{months.map((month,i)=><div className="welcome-bar-month" key={month}><div className="welcome-bar-pair"><i style={{height:income[i]+'%'}}/><i style={{height:expenses[i]+'%'}}/></div><span>{month}</span></div>)}</div><div className="welcome-chart-legend"><span><i/> {tr("Income")}</span><span><i/> {tr("Expenses")}</span></div></div>
      <div className="welcome-preview-goal"><div className="welcome-preview-title"><strong>{tr("Savings goal")}</strong><Target size={15}/></div><div className="welcome-goal-icon"><Target size={23}/></div><strong>{tr("Travel fund")}</strong><small>{tr("$1,200 of $2,000")}</small><div className="welcome-progress"><i/></div><span>{tr("60% complete")}</span></div>
    </div>
  </div>;
}

export default function Welcome({onStart,onExplore,onFeatures}){
  const {tr}=usePreferences();
  
  const {features,questions}=welcomeContent(tr);
  return <main className="welcome-main">
    <section className="panorama" aria-labelledby="welcome-title">
      <div className="panorama-art" aria-hidden="true">
        <div className="scene-day"><div className="scene-original"/></div>
        <div className="scene-night"/>
      </div>
      <div className="wrap panorama-copy">
        <h1 id="welcome-title">{tr("Your money,")}<br/><em>{tr("your pace.")}</em></h1>
        <p>{tr("Track your spending, set budgets, and save for the things that matter to you.")}</p>
        <div className="panorama-actions">
          <button className="welcome-button welcome-primary" onClick={onStart}>{tr("Get started")}</button>
          <button className="welcome-button welcome-secondary" onClick={onExplore}><CirclePlay size={20}/>{tr("Explore Moneta")}</button>
        </div>
      </div>
    </section>

    <section id="features" className="welcome-features wrap" aria-labelledby="welcome-features-title">
      <div className="welcome-section-heading">
        <h2 id="welcome-features-title">{tr("Better habits start here.")}</h2>
        <p>{tr("Simple tools for every part of your financial journey.")}</p>
      </div>
      <div className="welcome-features-grid">
        {features.map(({Icon,title,copy})=><article className="welcome-feature" key={title}><div className="welcome-feature-icon"><Icon size={23} strokeWidth={1.8}/></div><h3>{title}</h3><p>{copy}</p></article>)}
      </div>
    </section>

    <section id="how-it-works" className="welcome-showcase" aria-labelledby="welcome-showcase-title">
      <div className="wrap welcome-showcase-inner">
        <div className="welcome-showcase-copy">
          <h2 id="welcome-showcase-title">{tr("Clarity changes")} <em>{tr("everything.")}</em></h2>
          <p>{tr("See your balance, cash flow and spending in one intuitive dashboard. No more juggling spreadsheets.")}</p>
          <ul>{[tr("Create an account and set up your categories"),tr("Record income and expenses as they happen"),tr("Review reports, budgets and savings goals")].map(x=><li key={x}><Check size={17}/> {x}</li>)}</ul>
          <button className="welcome-button welcome-dark" onClick={onFeatures}>{tr("Discover all features")} <ArrowRight size={18}/></button>
        </div>
        <DashboardPreview/>
      </div>
    </section>

    <section id="faq" className="welcome-faq wrap" aria-labelledby="welcome-faq-title">
      <div><h2 id="welcome-faq-title">{tr("Good to know.")}</h2><p>{tr("Everything you need to take the first step.")}</p></div>
      <div className="welcome-questions">{questions.map(([question,answer])=><details key={question}><summary>{question}<span className="welcome-faq-plus" aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
    </section>

    <section className="welcome-cta wrap" aria-labelledby="welcome-cta-title">
      <div><h2 id="welcome-cta-title">{tr("Ready for a fresh start?")}</h2><p>{tr("Build a little more confidence with your money, one day at a time.")}</p></div>
      <button className="welcome-button welcome-primary" onClick={onStart}>{tr("Get started")} <ArrowUpRight size={19}/></button>
    </section>
  </main>;
}
