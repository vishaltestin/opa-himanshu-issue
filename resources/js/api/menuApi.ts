// import axios from 'axios';
import axios from '@/lib/api';
import { MenuResponse } from '@/types/menu';

export interface subMenu {
    id: string;
}

export const getMenu = async () => {
    const { data } = await axios.get<MenuResponse>('/menu');
    return data.data;
};

export const getSubMenu = async (payload: subMenu) => {
    const { data } = await axios.post('/sub-menu', payload);

    return data;
};

export const getOtherMenu = async () => {
    const { data } = await axios.get<MenuResponse>('/right-menu');
    return {
        menus: data.data,
        latestGame: data.latest_game_resource
    };
};

export const getFooterMenu = async () => {
    const { data } = await axios.get<MenuResponse>('/footer-menu');
    return data.data;
};
