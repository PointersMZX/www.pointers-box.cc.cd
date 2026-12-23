import type { ProfileConfig } from "../types/profileConfig";

export const profileConfig: ProfileConfig = {
	// 头像
	avatar: "/assets/images/avatar/jixing.png",

	// 名字
	name: "极星Pointers",

	// 个人签名
	bio: "别有忧愁暗恨生，此时无声胜有声。",

	// 链接配置
	// 已经预装的图标集：fa7-brands，fa7-regular，fa7-solid，material-symbols，simple-icons
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/PointersMZX",
			showName: false,
		},
		{
			name: "Email",
			icon: "fa7-solid:envelope",
			url: "mailto:466620751@qq.com",
			showName: false,
		},
	],
};
