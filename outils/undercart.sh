#!/bin/bash
# Profil estimé d'une boutique Shopify via l'API Undercart (gratuit : ~25 consultations/mois ; estimations peu fiables,
# toujours citer le champ revenueConfidence). Usage : outils/undercart.sh domaine.com
# Clé : variable d'environnement UNDERCART_API_KEY (Codex : Secrets), sinon injectée par le proxy (Claude).
key=${UNDERCART_API_KEY:-proxy-injected}
curl -s -m 60 "https://undercart.co/api/v1/stores/by-domain?domain=$1&add=true" -H "X-API-Key: $key"
