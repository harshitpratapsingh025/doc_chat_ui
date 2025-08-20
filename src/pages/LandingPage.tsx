import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Link } from 'react-router-dom';
import { MessageSquare, Settings, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChatInterface } from '@/components/ChatInterface';

const HeroSection = styled.section`
  background: var(--gradient-hero);
  height: 100vh;
  height: 100dvh; /* Dynamic viewport height for mobile */
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 30% 20%, hsl(262 83% 58% / 0.3) 0%, transparent 50%),
                radial-gradient(circle at 70% 80%, hsl(217 91% 60% / 0.2) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const Container = styled.div`
  position: relative;
  z-index: 1;
  max-width: 100%;
  margin: 0;
  padding: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;

  @media (min-width: 1024px) {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
  }
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  gap: 1rem;
  flex-shrink: 0;
  border-bottom: 1px solid hsl(0 0% 100% / 0.1);

  @media (min-width: 1024px) {
    margin-bottom: 3rem;
    padding: 1rem 0;
    border-bottom: none;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  flex-shrink: 0;

  @media (min-width: 768px) {
    gap: 1rem;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  font-size: 1.25rem;
  font-weight: bold;
  flex-shrink: 0;

  @media (min-width: 768px) {
    font-size: 1.5rem;
  }

  svg {
    width: 1.5rem;
    height: 1.5rem;

    @media (min-width: 768px) {
      width: 2rem;
      height: 2rem;
    }
  }
`;

const HeroContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0;
  text-align: center;
  min-height: 0;
  height: 100%;

  @media (min-width: 1024px) {
    flex-direction: row;
    align-items: center;
    gap: 4rem;
    text-align: left;
  }
`;

const HeroText = styled.div`
  flex: 1;
  color: white;
  display: none;

  @media (min-width: 1024px) {
    display: block;
  }

  h1 {
    font-size: clamp(2rem, 8vw, 4rem);
    font-weight: 800;
    line-height: 1.1;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, white 0%, hsl(262 83% 90%) 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;

    @media (min-width: 768px) {
      margin-bottom: 1.5rem;
    }
  }

  p {
    font-size: 1rem;
    line-height: 1.6;
    margin-bottom: 1.5rem;
    opacity: 0.9;
    max-width: 100%;

    @media (min-width: 768px) {
      font-size: 1.125rem;
      margin-bottom: 2rem;
    }

    @media (min-width: 1024px) {
      font-size: 1.25rem;
      max-width: 600px;
    }
  }
`;

const ChatSection = styled.div`
  flex: 1;
  width: 100%;
  max-width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media (min-width: 1024px) {
    max-width: 500px;
    height: auto;
    overflow: visible;
  }
`;

const FeatureGrid = styled.div`
  display: none;

  @media (min-width: 1024px) {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1rem;
    margin-top: 2rem;
    opacity: 0.8;
  }
`;

const FeatureCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background: hsl(0 0% 100% / 0.1);
  backdrop-filter: blur(8px);
  border: 1px solid hsl(0 0% 100% / 0.2);
  border-radius: var(--radius);
  color: white;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  text-align: center;

  @media (min-width: 640px) {
    justify-content: flex-start;
    text-align: left;
  }

  @media (min-width: 768px) {
    padding: 1rem;
    font-size: 0.9rem;
  }

  &:hover {
    background: hsl(0 0% 100% / 0.15);
    transform: translateY(-2px);
  }

  svg {
    flex-shrink: 0;
    opacity: 0.8;
    width: 1rem;
    height: 1rem;

    @media (min-width: 768px) {
      width: 1.25rem;
      height: 1.25rem;
    }
  }
`;

export default function LandingPage() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };
  return (
    <HeroSection className={isFullscreen ? 'fullscreen' : ''}>
      <Container className={isFullscreen ? 'fullscreen' : ''}>
        {!isFullscreen && (
          <Header>
            <Logo>
              <MessageSquare />
              <span>DocChat AI</span>
            </Logo>
            
            <HeaderActions>
              <Link to="/login">
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white/10"
                >
                  Sign In
                </Button>
              </Link>
              
              <Link to="/admin">
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm text-xs sm:text-sm"
                >
                  <Settings className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Admin Panel</span>
                  <span className="sm:hidden">Admin</span>
                </Button>
              </Link>
            </HeaderActions>
          </Header>
        )}

        <HeroContent className={isFullscreen ? 'fullscreen' : ''}>
          {!isFullscreen && (
            <HeroText>
              <h1>
                Chat with Your
                <br />
                Documents
              </h1>
              <p>
                Upload PDFs, text files, or provide website URLs. Our AI assistant 
                analyzes your content and answers questions with precise, contextual responses.
              </p>
              
              <FeatureGrid>
                <FeatureCard className="fade-in">
                  <MessageSquare />
                  <span>Natural Conversations</span>
                </FeatureCard>
                <FeatureCard className="fade-in" style={{ animationDelay: '0.1s' }}>
                  <Sparkles />
                  <span>Smart Analysis</span>
                </FeatureCard>
                <FeatureCard className="fade-in" style={{ animationDelay: '0.2s' }}>
                  <ArrowRight />
                  <span>Instant Responses</span>
                </FeatureCard>
              </FeatureGrid>
            </HeroText>
          )}

          <ChatSection className={isFullscreen ? 'fullscreen' : ''}>
            <div className={`h-full flex flex-col ${isFullscreen ? 'fullscreen-chat' : ''}`}>
              <ChatInterface 
                isFullscreen={isFullscreen}
                onToggleFullscreen={toggleFullscreen}
              />
            </div>
          </ChatSection>
        </HeroContent>
      </Container>
    </HeroSection>
  );
}