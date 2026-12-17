import { Link } from "react-router-dom";

import { communities } from "../categories";
import ConversationPreview from "./ConversationPreview";
import Footer from "./Footer";

import "./Home.css";

function Home() {
  return (
    <div className="container community-feed femme-home">

      {/* =================================
          MINIMAL FUTURISTIC HERO
      ================================= */}

      <header className="page-header futuristic-hero">
        <div className="hero-copy">

          <h1 className="hero-heading">
            <img
              src="/femmeworld-logo.png"
              alt="FemmeWorld"
              className="hero-logo"
            />
          </h1>

          <p className="feed-tagline">
            Her world. Her voice. Her story.
          </p>

          <p className="hero-description">
            A space for women to share, connect,
            inspire, and support one another.
          </p>

          <Link to="/dashboard" className="hero-scroll">
            Explore the community <span>→</span>
          </Link>

        </div>

        <div className="hero-visual" aria-hidden="true">

          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          <div className="hero-orb">
            <span>✧</span>
          </div>

          <span className="hero-star star-one">✦</span>
          <span className="hero-star star-two">✧</span>
          <span className="hero-star star-three">✦</span>

        </div>
      </header>

      {/* =================================
          COMMUNITY INTRODUCTION
      ================================= */}

      <section className="home-introduction">

        <div className="intro-photo">
          <img
            src="/images/community-women.png"
            alt="A group of sophisticated women connecting and laughing together"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.hidden = true;
            }}
          />

          <span className="intro-photo-label">
            ✧ Better together.
          </span>
        </div>

        <div className="intro-copy">

          <span className="editorial-eyebrow">
            THE FEMMEWORLD EXPERIENCE
          </span>

          <h2 className="editorial-section-title">
            Life is better in
            <span> good company.</span>
          </h2>

          <p>
            For the conversations you've been wanting
            to have, the questions you've been afraid
            to ask, and the connections you've been
            looking for.
          </p>

          <p>
            Ambitious. Curious. Evolving. FemmeWorld
            is a community for every version of you.
          </p>

          <Link
            to="/dashboard"
            className="editorial-primary-button"
          >
            Find your people →
          </Link>

        </div>

      </section>

      {/* =================================
          FEATURED CONVERSATIONS
      ================================= */}

      <ConversationPreview />

      {/* =================================
          EXPLORE COMMUNITIES
      ================================= */}

      <section className="home-communities">

        <header className="editorial-section-heading">

          <span className="editorial-eyebrow">
            ✧ FIND YOUR PEOPLE ✧
          </span>

          <h2 className="editorial-section-title">
            One world.
            <span> Six communities.</span>
          </h2>

          <p>
            There's a place for every version of you.
          </p>

          <div className="editorial-divider" />

        </header>

        <div className="home-community-grid">

          {communities.map((community) => (
            <Link
              key={community.slug}
              to={`/categories/${community.slug}`}
              className={`home-community-card community-${community.slug}`}
            >

              <div className="home-community-top">

                <span
                  className="home-community-icon"
                  aria-hidden="true"
                >
                  {community.icon}
                </span>

                <span aria-hidden="true">↗</span>

              </div>

              <h3>{community.name}</h3>

              <p>{community.description}</p>

              <span className="home-community-link">
                Explore community →
              </span>

            </Link>
          ))}

        </div>

      </section>

      {/* =================================
          COMMUNITY VALUES
      ================================= */}

      <section className="home-values">

        <header className="editorial-section-heading">

          <span className="editorial-eyebrow">
            BETTER TOGETHER
          </span>

          <h2 className="editorial-section-title">
            More than a community.
            <span> A connection.</span>
          </h2>

        </header>

        <div className="home-values-grid">

          <article className="home-value">

            <span aria-hidden="true">♡</span>

            <h3>Find connection.</h3>

            <p>
              Discover perspectives that feel familiar
              and conversations that remind you that
              you're not alone.
            </p>

          </article>

          <article className="home-value">

            <span aria-hidden="true">✦</span>

            <h3>Use your voice.</h3>

            <p>
              Share your experiences, ask questions,
              and express yourself on your own terms.
            </p>

          </article>

          <article className="home-value">

            <span aria-hidden="true">✿</span>

            <h3>Grow together.</h3>

            <p>
              Learn from women navigating life,
              embracing change, and becoming their
              next version.
            </p>

          </article>

        </div>

      </section>

      {/* =================================
          FINAL COMMUNITY INVITATION
      ================================= */}

      <section className="home-join">

        <div className="home-join-photo">

          <img
            src="/images/community-banner.png"
            alt="A group of confident women in a coordinated editorial portrait"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.hidden = true;
            }}
          />

        </div>

        <div className="home-join-content">

          <span className="home-join-symbols">
            ✧ ♡ ✧
          </span>

          <span className="editorial-eyebrow">
            YOUR WORLD IS WAITING
          </span>

          <h2>There's room for you here.</h2>

          <p>
            Come as you are. Share what matters.
            Leave feeling a little more connected.
          </p>

          <Link
            to="/dashboard"
            className="home-join-button"
          >
            Join the conversation →
          </Link>

          <span className="home-join-tagline">
            Her world. Her voice. Her story.
          </span>

        </div>

      </section>

      {/* =================================
          FOOTER
      ================================= */}

      <Footer />

    </div>
  );
}

export default Home;