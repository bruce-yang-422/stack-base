/**
 * Stack Base — Search, Filtering, and Sorting Engine
 * Pure functions shared by the main directory grid and the Cmd+K Command Palette.
 */

export function isWebTool(tool) {
  return Boolean(tool && (tool.isWebApp || (Array.isArray(tool.platforms) && tool.platforms.includes('web'))));
}

export function isStackBaseDomain(url) {
  try {
    const { hostname } = new URL(url);
    return hostname === 'stack-base.com' || hostname.endsWith('.stack-base.com');
  } catch {
    return false;
  }
}

export function getDomainGroup(url) {
  return isStackBaseDomain(url) ? 'stack-base' : 'external';
}

export function extractDomain(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.endsWith('github.io')) {
      const slug = parsed.pathname.replace(/^\/|\/$/g, '');
      return slug ? `${parsed.hostname}/${slug}` : parsed.hostname;
    }
    return parsed.hostname;
  } catch {
    return url;
  }
}

const LANG_TO_LOCALE = {
  zh: 'zh-Hant',
  'zh-CN': 'zh-Hans',
  en: 'en',
  ja: 'ja',
  ko: 'ko',
  vi: 'vi',
  th: 'th',
  id: 'id',
};

export function scoreToolMatch(tool, rawQuery, localizedCopy = null) {
  const query = (rawQuery || '').trim().toLowerCase();
  if (!query) return 1;

  const tokens = query.split(/\s+/).filter(Boolean);
  const nameZh = tool.name.zh.toLowerCase();
  const nameEn = tool.name.en.toLowerCase();
  const nameLocal = localizedCopy && localizedCopy.name ? localizedCopy.name.toLowerCase() : '';
  const slug = tool.id.toLowerCase();
  const domain = extractDomain(tool.url).toLowerCase();
  const subtitle = `${tool.subtitle.zh} ${tool.subtitle.en} ${(localizedCopy && localizedCopy.subtitle) || ''}`.toLowerCase();
  const summary = `${tool.summary.zh} ${tool.summary.en} ${tool.description.zh} ${tool.description.en} ${(localizedCopy && localizedCopy.summary) || ''} ${(localizedCopy && localizedCopy.description) || ''}`.toLowerCase();
  const keywords = (tool.keywords || []).join(' ').toLowerCase();
  const tech = (tool.tech || []).join(' ').toLowerCase();
  const platforms = (tool.platforms || []).join(' ').toLowerCase();

  let totalScore = 0;

  for (const token of tokens) {
    let tokenScore = 0;
    if (nameZh === token || nameEn === token || (nameLocal && nameLocal === token) || slug === token) {
      tokenScore = 100;
    } else if (
      nameZh.startsWith(token) ||
      nameEn.startsWith(token) ||
      (nameLocal && nameLocal.startsWith(token)) ||
      slug.startsWith(token)
    ) {
      tokenScore = 70;
    } else if (
      nameZh.includes(token) ||
      nameEn.includes(token) ||
      (nameLocal && nameLocal.includes(token)) ||
      slug.includes(token)
    ) {
      tokenScore = 50;
    } else if (domain.includes(token)) {
      tokenScore = 40;
    } else if (keywords.includes(token)) {
      tokenScore = 35;
    } else if (subtitle.includes(token)) {
      tokenScore = 25;
    } else if (tech.includes(token) || platforms.includes(token)) {
      tokenScore = 18;
    } else if (summary.includes(token)) {
      tokenScore = 12;
    }

    if (tokenScore === 0) return 0; // All tokens must match
    totalScore += tokenScore;
  }

  return totalScore;
}

export function filterAndSortTools(tools, options = {}) {
  const {
    query = '',
    category = 'all',
    platforms = [],
    domainScope = 'all',
    sort = 'default',
    lang = 'zh',
    usage = {},
    recent = [],
    getToolCopy = null,
  } = options;

  const recentRank = new Map();
  recent.forEach((item, index) => {
    recentRank.set(item.id, item.ts || (recent.length - index));
  });

  const matched = [];
  for (let i = 0; i < tools.length; i++) {
    const tool = tools[i];

    if (category && category !== 'all' && tool.category !== category) {
      continue;
    }

    if (domainScope && domainScope !== 'all' && getDomainGroup(tool.url) !== domainScope) {
      continue;
    }

    if (platforms && platforms.length > 0) {
      const hasAllPlatforms = platforms.every((tag) => tool.platforms.includes(tag));
      if (!hasAllPlatforms) continue;
    }

    const localizedCopy = typeof getToolCopy === 'function' ? getToolCopy(tool, lang) : null;
    const score = scoreToolMatch(tool, query, localizedCopy);
    if (score === 0) continue;

    matched.push({ tool, localizedCopy, score, originalIndex: i });
  }

  const hasQuery = Boolean((query || '').trim());
  const sortLocale = LANG_TO_LOCALE[lang] || 'en';

  matched.sort((a, b) => {
    if (hasQuery && b.score !== a.score) {
      return b.score - a.score;
    }

    const webDiff = Number(isWebTool(b.tool)) - Number(isWebTool(a.tool));

    if (sort === 'frequent') {
      const diff = (usage[b.tool.id] || 0) - (usage[a.tool.id] || 0);
      if (diff !== 0) return diff;
      if (webDiff !== 0) return webDiff;
    } else if (sort === 'recent') {
      const diff = (recentRank.get(b.tool.id) || 0) - (recentRank.get(a.tool.id) || 0);
      if (diff !== 0) return diff;
      if (webDiff !== 0) return webDiff;
    } else if (sort === 'alpha') {
      if (webDiff !== 0) return webDiff;
      const nameA = (a.localizedCopy && a.localizedCopy.name) || a.tool.name[lang] || a.tool.name.zh;
      const nameB = (b.localizedCopy && b.localizedCopy.name) || b.tool.name[lang] || b.tool.name.zh;
      return nameA.localeCompare(nameB, sortLocale);
    } else if (webDiff !== 0) {
      return webDiff;
    }

    return a.originalIndex - b.originalIndex;
  });

  return matched.map((item) => item.tool);
}

export function computeCatalogStats(tools) {
  const stackBase = tools.filter((t) => isStackBaseDomain(t.url)).length;
  const external = tools.length - stackBase;
  return {
    total: tools.length,
    stackBase,
    external,
    web: tools.filter((t) => t.platforms.includes('web')).length,
    pwa: tools.filter((t) => t.platforms.includes('pwa')).length,
    extension: tools.filter((t) => t.platforms.includes('extension')).length,
    android: tools.filter((t) => t.platforms.includes('android')).length,
  };
}
