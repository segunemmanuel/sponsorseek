<script setup lang="ts">
import { ref } from 'vue'
import { Search, Loader2, CheckCircle2, ShieldCheck, Briefcase, Globe } from 'lucide-vue-next'
import axios from 'axios'

const API_URL = 'http://localhost:3001/api'

const searchTerm = ref('')
const loading = ref(false)
const sponsorResults = ref<any[]>([])
const jobResults = ref<any[]>([])
const targetUrl = ref('')
const statusMessage = ref('')
const currentStep = ref(0) // 0: idle, 1: checking license, 2: searching jobs

function getHostname(url: string) {
  try {
    return new URL(url).hostname
  } catch (e) {
    return url || 'unknown source'
  }
}

async function handleSearch() {
  if (!searchTerm.value) return
  
  loading.value = true
  sponsorResults.value = []
  jobResults.value = []
  targetUrl.value = ''
  currentStep.value = 1
  statusMessage.value = 'Verifying sponsorship license...'

  try {
    // 1. Search Sponsors
    const sponsorRes = await axios.get(`${API_URL}/search?q=${encodeURIComponent(searchTerm.value)}`)
    sponsorResults.value = sponsorRes.data.results
    
    if (sponsorResults.value.length > 0) {
      const topSponsor = sponsorResults.value[0].name
      currentStep.value = 2
      statusMessage.value = `License found! Searching for careers at ${topSponsor}...`
      
      // 2. Search Jobs (now career links)
      const jobRes = await axios.get(`${API_URL}/jobs?company=${encodeURIComponent(topSponsor)}`)
      jobResults.value = jobRes.data.links
      statusMessage.value = jobResults.value.length > 0 ? 'Discovery complete!' : 'No career pages detected.'
    } else {
      statusMessage.value = 'No sponsorship license found for this term.'
    }
  } catch (err) {
    console.error(err)
    statusMessage.value = 'An error occurred during search.'
  } finally {
    loading.value = false
    currentStep.value = 0
  }
}
</script>

<template>
  <div class="neobrutal-card">
    <div class="header">
      <h1>SponsorSeek</h1>
      <p>Verify UK sponsorship & find open roles with AI</p>
    </div>

    <div class="search-container">
      <input 
        v-model="searchTerm" 
        @keyup.enter="handleSearch"
        placeholder="Enter company name..."
        :disabled="loading"
      />
      <button @click="handleSearch" :disabled="loading">
        <Loader2 v-if="loading" class="icon-loading" :size="20" />
        <Search v-else :size="20" />
        <span>{{ loading ? 'Search' : 'Search' }}</span>
      </button>
    </div>

    <div v-if="statusMessage" class="status-indicator">
      <CheckCircle2 v-if="!loading && sponsorResults.length > 0" :size="24" />
      <span>{{ statusMessage }}</span>
    </div>

    <div class="results-grid" v-if="sponsorResults.length > 0 || jobResults.length > 0">
      <!-- Sponsorship Info -->
      <div class="section-container">
        <h2 class="section-title">
          <ShieldCheck :size="24" />
          License
        </h2>
        <div v-for="s in sponsorResults" :key="s.name" class="sponsor-item">
          <h3 class="sponsor-name">{{ s.name }}</h3>
          <p class="sponsor-location">{{ s.city }}, {{ s.county || 'UK' }}</p>
          <div class="badge-group">
            <div class="badge">{{ s.type }}</div>
            <div class="badge">{{ s.route }}</div>
          </div>
        </div>
      </div>

      <!-- Job Discovery Links -->
      <div class="section-container">
        <h2 class="section-title">
          <Globe :size="24" />
          Careers
        </h2>
        
        <div v-if="loading && currentStep === 2" class="loading-item">
          <Loader2 class="icon-loading" :size="32" style="margin-bottom: 1rem" />
          <p>AI is thinking...</p>
        </div>
        
        <div v-else-if="jobResults.length > 0" class="search-results">
          <div v-for="link in jobResults" :key="link.url" class="search-item">
            <span class="search-url">{{ getHostname(link.url) }}</span>
            <a :href="link.url" target="_blank" class="search-title">{{ link.title }}</a>
            <p class="search-snippet">{{ link.snippet }}</p>
          </div>
        </div>
        
        <div v-else-if="!loading && currentStep === 0 && sponsorResults.length > 0" class="loading-item" style="border-style: solid">
          No portals detected.
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped>
</style>
