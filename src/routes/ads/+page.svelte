<script>
  import Seo from '#lib/Seo.svelte';
  import { site } from '#lib/site.js';
  import { apps } from '#lib/apps.js';

  const withAds = apps.filter((app) => app.ads);
</script>

<Seo title="Why there are ads · {site.name}" description="Ads help keep our games and apps free while we maintain them. Paid apps have no ads." />

<article class="container article py-5">
  <h1 class="h2">Why there are ads</h1>
  <p class="lead">
    Ads help keep our games and apps free while we can still maintain them. They are how we earn
    money from the free ones.
  </p>
  <p>
    {site.name} is an independent developer. When a game or app shows you an ad, the ad company
    can pay us for it. This is our purpose in adding ads: to earn an income from this work, so we
    can keep doing it.
  </p>

  <h2 class="h5">Pay once, no subscriptions</h2>
  <p>A paid app is a one-time purchase: you pay once, and it shows no ads.</p>
  <p>
    Where a free game or app offers to remove ads, that is a one-time purchase too. We have no
    plans for subscriptions.
  </p>

  <h2 class="h5">We value your experience</h2>
  <p>We will not flood you with ads. We aim to keep them from getting in your way.</p>

  <h2 class="h5">What the money helps with</h2>
  <ul>
    <li>Making new games and apps</li>
    <li>Fixing bugs</li>
    <li>Keeping up with new phones and new versions of Android</li>
    <li>Earning a living from this work</li>
  </ul>

  <h2 class="h5">The ads you may see</h2>
  <p>
    Some ads fill the screen and appear on their own. Others are optional: you choose to watch one
    and get a reward in the game.
  </p>
  <p>These games show ads:</p>
  <ul>
    {#each withAds as app (app.slug)}
      <li>
        {app.title}{#if app.privacyUrl}: <a href={app.privacyUrl}>privacy policy</a>{/if}
      </li>
    {/each}
  </ul>

  <h2 class="h5">Your data</h2>
  <p>
    The ads come from Google AdMob, which collects data from your device. Each game’s privacy
    policy says what is collected and what choices you have.
  </p>

  <h2 class="h5">Other ways to help</h2>
  <p>
    Tell a friend about a game you like, or <a href="/#support">send us a bug report or an idea</a>.
    Both help a lot.
  </p>
</article>
