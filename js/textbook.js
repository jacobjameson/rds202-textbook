/**
 * Decision Science Textbook - Core JavaScript Framework
 * Decision Science for Public Health
 */

// ============================================================================
// 1. CaseStudySwitcher Module
// ============================================================================
const CaseStudySwitcher = (() => {
  /**
   * Initialize case study switcher functionality.
   * Supports both BEM naming (.case-study__tab) and simple naming (.tab-button).
   */
  function init() {
    // BEM-style containers
    document.querySelectorAll('.case-study').forEach(container => {
      setupContainer(container);
    });
    // Simple-style containers (from chapter HTML)
    document.querySelectorAll('.case-study-section').forEach(container => {
      setupContainer(container);
    });
  }

  /**
   * Setup event listeners for a single case study container
   */
  function setupContainer(container) {
    // Support both .case-study__tab and .tab-button selectors
    const tabs = container.querySelectorAll('.case-study__tab, .tab-button');

    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        const panelId = tab.dataset.panelId || tab.dataset.panel;
        if (panelId) switchPanel(container, panelId);
      });
    });
  }

  /**
   * Switch to a specific panel in a container
   */
  function switchPanel(container, panelId) {
    // Remove active state from all tabs and panels
    const allTabs = container.querySelectorAll('.case-study__tab, .tab-button');
    const allPanels = container.querySelectorAll('.case-study__panel, .case-study-panel');

    allTabs.forEach(tab => {
      tab.classList.remove('case-study__tab--active');
      tab.classList.remove('active');
    });
    allPanels.forEach(panel => {
      panel.classList.remove('case-study__panel--active');
      panel.classList.remove('active');
      panel.style.display = 'none';
    });

    // Add active state to selected tab and panel
    const activeTab = container.querySelector(`[data-panel-id="${panelId}"], [data-panel="${panelId}"]`);
    const activePanel = container.querySelector(`.case-study__panel[data-panel-id="${panelId}"], .case-study-panel[data-panel="${panelId}"]`);

    if (activeTab) {
      activeTab.classList.add('case-study__tab--active');
      activeTab.classList.add('active');
    }
    if (activePanel) {
      activePanel.classList.add('case-study__panel--active');
      activePanel.classList.add('active');
      activePanel.style.display = 'block';
    }
  }

  return {
    init: init,
    switchPanel: switchPanel
  };
})();

// ============================================================================
// 2. DecisionGraph Module (D3.js utility library)
// ============================================================================
const DecisionGraph = (() => {
  // Color conventions for decision science visualizations
  const COLORS = {
    optimalPath: '#2D6A4F',      // Green
    costLine: '#C05621',          // Orange
    effectivenessLine: '#2B6CB0', // Blue
    icerThreshold: '#805AD5',     // Purple
    sensitivityRange: '#E53E3E'   // Red
  };

  // Default configuration
  const DEFAULT_CONFIG = {
    width: 520,
    height: 380,
    margin: { top: 20, right: 20, bottom: 40, left: 60 },
    xLabel: 'X Axis',
    yLabel: 'Y Axis',
    xDomain: [0, 100],
    yDomain: [0, 100],
    gridLines: true,
    animate: false,
    animationDuration: 800
  };

  /**
   * Create a new decision graph
   * @param {string} selector - CSS selector for container
   * @param {object} options - Configuration options
   * @returns {object} Context object with graph methods
   */
  function create(selector, options = {}) {
    const config = { ...DEFAULT_CONFIG, ...options };

    // Calculate dimensions
    const innerWidth = config.width - config.margin.left - config.margin.right;
    const innerHeight = config.height - config.margin.top - config.margin.bottom;

    // Select container and clear it
    const container = document.querySelector(selector);
    if (!container) {
      console.error(`DecisionGraph: Container "${selector}" not found`);
      return null;
    }
    container.innerHTML = '';

    // Create SVG
    const svg = d3.select(container)
      .append('svg')
      .attr('width', config.width)
      .attr('height', config.height)
      .attr('class', 'decision-graph');

    // Create main group
    const g = svg.append('g')
      .attr('transform', `translate(${config.margin.left},${config.margin.top})`);

    // Create scales
    const xScale = d3.scaleLinear()
      .domain(config.xDomain)
      .range([0, innerWidth]);

    const yScale = d3.scaleLinear()
      .domain(config.yDomain)
      .range([innerHeight, 0]);

    // Create axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale);

    // Add grid lines if enabled
    if (config.gridLines) {
      g.append('g')
        .attr('class', 'grid grid-x')
        .attr('transform', `translate(0,${innerHeight})`)
        .call(d3.axisBottom(xScale)
          .tickSize(-innerHeight)
          .tickFormat('')
        );

      g.append('g')
        .attr('class', 'grid grid-y')
        .call(d3.axisLeft(yScale)
          .tickSize(-innerWidth)
          .tickFormat('')
        );
    }

    // Add axes
    g.append('g')
      .attr('class', 'axis axis-x')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis);

    g.append('g')
      .attr('class', 'axis axis-y')
      .call(yAxis);

    // Add axis labels
    svg.append('text')
      .attr('class', 'axis-label axis-label-x')
      .attr('x', config.width / 2)
      .attr('y', config.height - 5)
      .style('text-anchor', 'middle')
      .text(config.xLabel);

    svg.append('text')
      .attr('class', 'axis-label axis-label-y')
      .attr('transform', 'rotate(-90)')
      .attr('x', -config.height / 2)
      .attr('y', 15)
      .style('text-anchor', 'middle')
      .text(config.yLabel);

    // Create line generator
    const line = d3.line()
      .x(d => xScale(d.x))
      .y(d => yScale(d.y));

    // Create area generator
    const area = d3.area()
      .x(d => xScale(d.x))
      .y0(d => yScale(d.y0 !== undefined ? d.y0 : 0))
      .y1(d => yScale(d.y));

    // Context object with methods
    const context = {
      svg: svg,
      g: g,
      xScale: xScale,
      yScale: yScale,
      config: config,
      innerWidth: innerWidth,
      innerHeight: innerHeight,
      line: line,
      area: area,

      /**
       * Add a line to the graph
       */
      addLine: function(data, color = COLORS.optimalPath, opts = {}) {
        const lineOpts = {
          class: 'dynamic',
          strokeWidth: 2,
          opacity: 1,
          ...opts
        };

        g.append('path')
          .attr('class', lineOpts.class)
          .attr('d', line(data))
          .attr('stroke', color)
          .attr('stroke-width', lineOpts.strokeWidth)
          .attr('fill', 'none')
          .attr('opacity', lineOpts.opacity);

        return this;
      },

      /**
       * Add shaded area to the graph
       */
      addShaded: function(data, color = COLORS.sensitivityRange, opts = {}) {
        const shadedOpts = {
          class: 'dynamic',
          opacity: 0.3,
          ...opts
        };

        g.append('path')
          .attr('class', shadedOpts.class)
          .attr('d', area(data))
          .attr('fill', color)
          .attr('opacity', shadedOpts.opacity);

        return this;
      },

      /**
       * Add a point to the graph
       */
      addPoint: function(x, y, opts = {}) {
        const pointOpts = {
          class: 'dynamic',
          radius: 5,
          color: COLORS.optimalPath,
          ...opts
        };

        g.append('circle')
          .attr('class', pointOpts.class)
          .attr('cx', xScale(x))
          .attr('cy', yScale(y))
          .attr('r', pointOpts.radius)
          .attr('fill', pointOpts.color);

        return this;
      },

      /**
       * Add a dashed reference line
       */
      addDashedLine: function(points, color = COLORS.icerThreshold, opts = {}) {
        const dashedOpts = {
          class: 'dynamic',
          strokeWidth: 2,
          opacity: 0.7,
          ...opts
        };

        g.append('line')
          .attr('class', dashedOpts.class)
          .attr('x1', xScale(points.x1))
          .attr('y1', yScale(points.y1))
          .attr('x2', xScale(points.x2))
          .attr('y2', yScale(points.y2))
          .attr('stroke', color)
          .attr('stroke-width', dashedOpts.strokeWidth)
          .attr('stroke-dasharray', '5,5')
          .attr('opacity', dashedOpts.opacity);

        return this;
      },

      /**
       * Add a text label
       */
      addLabel: function(x, y, text, opts = {}) {
        const labelOpts = {
          class: 'graph-label',
          fontSize: 12,
          anchor: 'middle',
          color: '#000',
          ...opts
        };

        g.append('text')
          .attr('class', labelOpts.class)
          .attr('x', xScale(x))
          .attr('y', yScale(y))
          .attr('font-size', labelOpts.fontSize)
          .attr('text-anchor', labelOpts.anchor)
          .attr('fill', labelOpts.color)
          .text(text);

        return this;
      },

      /**
       * Clear dynamic elements from the graph
       */
      clear: function() {
        g.selectAll('.dynamic').remove();
        g.selectAll('.graph-label').remove();
        return this;
      }
    };

    return context;
  }

  return {
    create: create,
    COLORS: COLORS,
    DEFAULT_CONFIG: DEFAULT_CONFIG
  };
})();

// ============================================================================
// 3. SidebarNav Module
// ============================================================================
const SidebarNav = (() => {
  const SELECTORS = {
    sidebar: '.sidebar',
    link: '.sidebar__link',
    linkActive: '.sidebar__link--active'
  };

  let observerInstance = null;

  /**
   * Initialize sidebar navigation with IntersectionObserver
   */
  function init() {
    const headers = document.querySelectorAll('h2[id], h3[id]');

    if (headers.length === 0) {
      console.warn('SidebarNav: No headers with id attributes found');
      return;
    }

    // Create intersection observer
    const observerOptions = {
      rootMargin: '-20% 0px -80% 0px'
    };

    observerInstance = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          updateActiveLink(entry.target.id);
        }
      });
    }, observerOptions);

    // Observe all headers
    headers.forEach(header => {
      observerInstance.observe(header);
    });
  }

  /**
   * Update the active sidebar link
   */
  function updateActiveLink(headerId) {
    const links = document.querySelectorAll(SELECTORS.link);

    links.forEach(link => {
      link.classList.remove('sidebar__link--active');

      // Check if link points to this header
      const href = link.getAttribute('href');
      if (href === `#${headerId}`) {
        link.classList.add('sidebar__link--active');

        // Scroll sidebar to show active link if needed
        scrollSidebarToLink(link);
      }
    });
  }

  /**
   * Scroll sidebar to show the active link
   */
  function scrollSidebarToLink(link) {
    const sidebar = document.querySelector(SELECTORS.sidebar);
    if (!sidebar) return;

    const linkOffset = link.offsetTop;
    const sidebarHeight = sidebar.clientHeight;
    const linkHeight = link.clientHeight;

    // Only scroll if link is outside visible area
    if (linkOffset < sidebar.scrollTop || linkOffset + linkHeight > sidebar.scrollTop + sidebarHeight) {
      sidebar.scrollTop = linkOffset - sidebarHeight / 2 + linkHeight / 2;
    }
  }

  /**
   * Destroy the observer
   */
  function destroy() {
    if (observerInstance) {
      observerInstance.disconnect();
      observerInstance = null;
    }
  }

  return {
    init: init,
    updateActiveLink: updateActiveLink,
    destroy: destroy
  };
})();

// ============================================================================
// 4. TextbookStructure Module
// ============================================================================
const TextbookStructure = (() => {
  const textbook = {
    title: 'Decision Science for Public Health',
    subtitle: 'An Interactive Approach',
    authors: 'Sue Goldie & Jacob Jameson',
    parts: [
      {
        title: 'Decision Analysis Foundations',
        number: 1,
        chapters: [
          {
            number: 1,
            title: 'Introduction to Decision Analysis',
            slug: 'ch01-intro-decision-analysis'
          },
          {
            number: 2,
            title: 'Structuring Problems and Decision Trees',
            slug: 'ch02-structuring-decision-trees'
          },
          {
            number: 3,
            title: 'Bayes\' Theorem and Probability Revision',
            slug: 'ch03-bayes-probability-revision'
          }
        ]
      },
      {
        title: 'Diagnostic Testing and Evaluation',
        number: 2,
        chapters: [
          {
            number: 4,
            title: 'Tests with Dichotomous and Continuous Results',
            slug: 'ch04-dichotomous-continuous-tests'
          },
          {
            number: 5,
            title: 'Tests with Continuous and Categorical Results',
            slug: 'ch05-continuous-categorical-tests'
          },
          {
            number: 6,
            title: 'Screening and Diagnostic Strategies',
            slug: 'ch06-screening-diagnostic-strategies'
          }
        ]
      },
      {
        title: 'Valuing Health Outcomes',
        number: 3,
        chapters: [
          {
            number: 7,
            title: 'Valuing Individual Health Outcomes',
            slug: 'ch07-valuing-individual-outcomes'
          },
          {
            number: 8,
            title: 'Population Health Outcomes',
            slug: 'ch08-population-health-outcomes'
          }
        ]
      },
      {
        title: 'Economic Evaluation',
        number: 4,
        chapters: [
          {
            number: 9,
            title: 'Introduction to Economic Evaluation',
            slug: 'ch09-intro-economic-evaluation'
          },
          {
            number: 10,
            title: 'Cost-Effectiveness Analysis: Foundations',
            slug: 'ch10-cost-effectiveness-foundations'
          },
          {
            number: 11,
            title: 'Cost-Effectiveness Analysis: Advanced Topics',
            slug: 'ch11-cost-effectiveness-advanced'
          },
          {
            number: 12,
            title: 'Discounting and Policy Applications',
            slug: 'ch12-discounting-policy-applications'
          }
        ]
      }
    ]
  };

  /**
   * Get all chapters in reading order
   * @returns {array} Flat array of all chapters with part information
   */
  function getAllChapters() {
    const chapters = [];

    textbook.parts.forEach(part => {
      part.chapters.forEach(chapter => {
        chapters.push({
          ...chapter,
          partNumber: part.number,
          partTitle: part.title
        });
      });
    });

    return chapters;
  }

  /**
   * Get adjacent chapters (previous and next)
   * @param {number} chapterNumber - Chapter number
   * @returns {object} Object with prev and next chapter data
   */
  function getAdjacentChapters(chapterNumber) {
    const allChapters = getAllChapters();
    const currentIndex = allChapters.findIndex(ch => ch.number === chapterNumber);

    if (currentIndex === -1) {
      return { prev: null, next: null };
    }

    return {
      prev: currentIndex > 0 ? allChapters[currentIndex - 1] : null,
      next: currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null
    };
  }

  /**
   * Get a chapter by number
   * @param {number} chapterNumber - Chapter number
   * @returns {object} Chapter data or null
   */
  function getChapter(chapterNumber) {
    const chapters = getAllChapters();
    return chapters.find(ch => ch.number === chapterNumber) || null;
  }

  /**
   * Get a chapter by slug
   * @param {string} slug - Chapter slug
   * @returns {object} Chapter data or null
   */
  function getChapterBySlug(slug) {
    const chapters = getAllChapters();
    return chapters.find(ch => ch.slug === slug) || null;
  }

  /**
   * Get a specific part
   * @param {number} partNumber - Part number
   * @returns {object} Part data or null
   */
  function getPart(partNumber) {
    return textbook.parts.find(p => p.number === partNumber) || null;
  }

  return {
    textbook: textbook,
    getAllChapters: getAllChapters,
    getAdjacentChapters: getAdjacentChapters,
    getChapter: getChapter,
    getChapterBySlug: getChapterBySlug,
    getPart: getPart
  };
})();

// ============================================================================
// DOM Initialization
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize case study switcher
  CaseStudySwitcher.init();

  // Initialize sidebar navigation
  SidebarNav.init();

  console.log('Textbook framework initialized');
  console.log(`Decision Science: ${TextbookStructure.textbook.title}`);
});

// ============================================================================
// Export for use in other modules (if using ES6 modules)
// ============================================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    CaseStudySwitcher,
    DecisionGraph,
    SidebarNav,
    TextbookStructure
  };
}
