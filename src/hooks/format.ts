export const FormatISOtoPTBR = (dataIso: string | undefined): string => {
  if (!dataIso) {
    return '';
  }
  // Sem horário, o Date assume meia-noite em UTC e volta um dia no Brasil.
  const apenasData = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dataIso);
  if (apenasData) {
    const [, ano, mes, dia] = apenasData;
    return `${dia}/${mes}/${ano}`;
  }

  const data = new Date(dataIso);
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = data.getFullYear();
  return `${dia}/${mes}/${ano}`;
};

export const formatarDataHoraPTBR = (isoString: string): string => {
  const date = new Date(isoString);

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${day}/${month}/${year} - ${hours}:${minutes}`;
};
