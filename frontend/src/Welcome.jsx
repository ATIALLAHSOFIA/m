import React from 'react';
import {ArrowDown, ArrowDownLeft, ArrowRight, ArrowUpRight, Wallet, PieChart, Target, ShieldCheck, Check, TrendingUp} from 'lucide-react';

const features = [
  {Icon:Wallet, title:'Track every transaction', copy:'Record income and expenses and find exactly where your money goes.'},
  {Icon:PieChart, title:'Budget with confidence', copy:'Set monthly limits by category and see your progress as you spend.'},
  {Icon:Target, title:'Make saving a habit', copy:'Set savings goals and keep your next big milestone in sight.'}
];

const questions = [
  ['Is Moneta a bank?', 'No. Moneta is a personal finance tracker. It does not hold or transfer money.'],
  ['How do monthly budgets work?', 'Set a spending limit for an expense category and month. As you record expenses, Moneta shows how much of that budget you have used.'],
  ['Can I export my transactions?', 'Yes. You can export your selected month or filtered transaction records as a CSV file.'],
  ['Can I manage my account?', 'Yes. Settings lets you change your display name, appearance, balance privacy and password.'],
  ['How do I get started?', 'Create an account, add your income and expenses, and the dashboard will show your own financial overview.']
];

function DashboardPreview(){
  const months = ['Jan','Feb','Mar','Apr','May','Jun'];
  const income = [55, 70, 60, 84, 72, 95];
  const expenses = [36, 46, 40, 54, 44, 55];
  return <div className="welcome-preview" aria-label="Illustrative dashboard preview with sample figures">
    <div className="welcome-preview-top"><span className="welcome-preview-brand"><Wallet size={17}/> Moneta</span><span className="welcome-preview-label">Illustrative preview</span></div>
    <div className="welcome-preview-heading"><div><small>Overview</small><h3>Your monthly snapshot</h3></div><span className="welcome-preview-date">June</span></div>
    <div className="welcome-preview-stats">
      <div className="welcome-preview-balance"><small>Total balance</small><strong>$4,280.00</strong><span><TrendingUp size={14}/> Example balance</span></div>
      <div><small><ArrowDownLeft size={13}/> Income</small><strong>$3,600</strong><span>Recorded this month</span></div>
      <div><small><ArrowUpRight size={13}/> Expenses</small><strong>$1,820</strong><span>Recorded this month</span></div>
    </div>
    <div className="welcome-preview-body">
      <div className="welcome-preview-chart"><div className="welcome-preview-title"><strong>Cash flow</strong><span>Last 6 months</span></div><div className="welcome-bars" aria-hidden="true">{months.map((month,i)=><div className="welcome-bar-month" key={month}><div className="welcome-bar-pair"><i style={{height:income[i]+'%'}}/><i style={{height:expenses[i]+'%'}}/></div><span>{month}</span></div>)}</div><div className="welcome-chart-legend"><span><i/> Income</span><span><i/> Expenses</span></div></div>
      <div className="welcome-preview-goal"><div className="welcome-preview-title"><strong>Savings goal</strong><Target size={15}/></div><div className="welcome-goal-icon"><Target size={23}/></div><strong>Travel fund</strong><small>$1,200 of $2,000</small><div className="welcome-progress"><i/></div><span>60% complete</span></div>
    </div>
  </div>;
}

export default function Welcome({onStart,onExplore,onFeatures}){
  return <main className="welcome-main">
    <section className="welcome-hero wrap" aria-labelledby="welcome-title">
      <img className="welcome-hero-photo" src="/moneta-welcome.webp" alt="" fetchpriority="high" decoding="async"/>
      <div className="welcome-hero-overlay"/>
      <div className="welcome-hero-content">
        <p className="welcome-kicker"><span/> Personal finance, made simple</p>
        <h1 id="welcome-title">Your money.<br/>Your <em>next move.</em></h1>
        <p className="welcome-lead">Take control of everyday spending, build better budgets and save for the life you want. All in one place.</p>
        <div className="welcome-actions">
          <button className="welcome-button welcome-primary" onClick={onStart}>Create your account <ArrowUpRight size={19}/></button>
          <button className="welcome-button welcome-secondary" onClick={onExplore}>Explore Moneta <ArrowDown size={18}/></button>
        </div>
        <p className="welcome-trust"><ShieldCheck size={17}/> Your personal finance tracker, not a bank.</p>
      </div>
    </section>

    <section id="features" className="welcome-features wrap" aria-labelledby="welcome-features-title">
      <div className="welcome-section-heading">
        <h2 id="welcome-features-title">Better habits start here.</h2>
        <p>Simple tools for every part of your financial journey.</p>
      </div>
      <div className="welcome-features-grid">
        {features.map(({Icon,title,copy})=><article className="welcome-feature" key={title}><div className="welcome-feature-icon"><Icon size={23} strokeWidth={1.8}/></div><h3>{title}</h3><p>{copy}</p></article>)}
      </div>
    </section>

    <section id="how-it-works" className="welcome-showcase" aria-labelledby="welcome-showcase-title">
      <div className="wrap welcome-showcase-inner">
        <div className="welcome-showcase-copy">
          <h2 id="welcome-showcase-title">Clarity changes <em>everything.</em></h2>
          <p>See your balance, cash flow and spending in one intuitive dashboard. No more juggling spreadsheets.</p>
          <ul>{['Create an account and set up your categories','Record income and expenses as they happen','Review reports, budgets and savings goals'].map(x=><li key={x}><Check size={17}/> {x}</li>)}</ul>
          <button className="welcome-button welcome-dark" onClick={onFeatures}>Discover all features <ArrowRight size={18}/></button>
        </div>
        <DashboardPreview/>
      </div>
    </section>

    <section id="faq" className="welcome-faq wrap" aria-labelledby="welcome-faq-title">
      <div><h2 id="welcome-faq-title">Good to know.</h2><p>Everything you need to take the first step.</p></div>
      <div className="welcome-questions">{questions.map(([question,answer])=><details key={question}><summary>{question}<span className="welcome-faq-plus" aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
    </section>

    <section className="welcome-cta wrap" aria-labelledby="welcome-cta-title">
      <div><h2 id="welcome-cta-title">Ready for a fresh start?</h2><p>Build a little more confidence with your money, one day at a time.</p></div>
      <button className="welcome-button welcome-primary" onClick={onStart}>Get started <ArrowUpRight size={19}/></button>
    </section>
  </main>;
}
