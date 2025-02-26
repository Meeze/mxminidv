import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, ],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  socialLinks = [
    { name: 'Twitter', url: 'https://twitter.com/yourprofile', icon: 'twitter.png' },
    { name: 'Instagram', url: 'https://instagram.com/yourprofile', icon: 'instagram.png' },
    { name: 'Shop', url: 'https://yourshop.com', icon: 'shop.png' },
    { name: 'TikTok', url: 'https://tiktok.com/@yourprofile', icon: 'tiktok.png' },
    { name: 'YouTube', url: 'https://youtube.com/yourchannel', icon: 'youtube.png' },
    { name: 'Discord', url: 'https://discord.gg/yourinvite', icon: 'discord.png' },
    { name: 'Discord', url: 'https://discord.gg/yourinvite', icon: 'discord.png' },
    { name: 'Xing', url: 'https://www.xing.com/profile/YourProfile', icon: 'xing.png' },
    { name: 'GitHub', url: 'https://github.com/yourprofile', icon: 'github.png' }
  ];
}
