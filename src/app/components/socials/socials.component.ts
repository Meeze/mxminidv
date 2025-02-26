import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';


@Component({
  selector: 'app-socials',
  imports: [CommonModule, ],
  standalone: true,
  templateUrl: './socials.component.html',
  styleUrl: './socials.component.scss'
})
export class SocialsComponent {
  socialLinks = [
  //  { name: 'Twitter', url: 'https://twitter.com/yourprofile', icon: 'assets/images/twitter.png' },
    { name: 'Instagram', url: 'https://instagram.com/yourprofile', icon: 'assets/images/instagram.png' },
  //  { name: 'Shop', url: 'https://yourshop.com', icon: 'assets/images/shop.png' },
    { name: 'YouTube', url: 'https://youtube.com/yourchannel', icon: 'assets/images/youtube.png' },
    { name: 'Discord', url: 'https://discord.gg/yourinvite', icon: 'assets/images/discord.png' },
  //  { name: 'TikTok', url: 'https://tiktok.com/@yourprofile', icon: 'assets/images/tiktok.png' },
  //  { name: 'Xing', url: 'https://www.xing.com/profile/YourProfile', icon: 'assets/images/xing.png' },
    { name: 'GitHub', url: 'https://github.com/yourprofile', icon: 'assets/images/github.png' }
  ];
}
