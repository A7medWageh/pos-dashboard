export interface Manager {
  id: string;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  avatarLetter: string;
  createdAt: string;
}

export interface CreateManagerDto {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  password?: string;
  confirmPassword?: string;
}

export interface UpdateManagerDto extends Partial<CreateManagerDto> {
  id: string;
}

