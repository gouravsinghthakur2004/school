<aside class="sidebar">
    <div class="sidebar-brand">
        <div class="sidebar-brand-icon">🌿</div>
        <span class="sidebar-brand-name">Bloom Academy</span>
    </div>

    <nav class="sidebar-nav">
        <?php foreach ($sidebarItems as $sectionTitle => $items): ?>
            <div class="sidebar-section">
                <div class="sidebar-section-title"><?= esc($sectionTitle) ?></div>
                <?php foreach ($items as $item): 
                    $activeClass = (uri_string() === $item['href']) ? 'active' : ''; 
                ?>
                    <a href="<?= base_url($item['href']) ?>" class="sidebar-item <?= $activeClass ?>">
                        <span class="sidebar-item-icon"><?= $item['icon'] ?></span>
                        <span class="sidebar-text"><?= esc($item['text']) ?></span>
                        <span class="sidebar-tooltip"><?= esc($item['text']) ?></span>
                    </a>
                <?php endforeach; ?>
            </div>
        <?php endforeach; ?>

        <div class="sidebar-section">
            <div class="sidebar-section-title">Account</div>
            <button id="sidebarLogoutBtn" class="sidebar-item sidebar-logout">
                <span class="sidebar-item-icon">🚪</span>
                <span class="sidebar-text">Logout</span>
                <span class="sidebar-tooltip">Logout</span>
            </button>
        </div>
    </nav>
</aside>
