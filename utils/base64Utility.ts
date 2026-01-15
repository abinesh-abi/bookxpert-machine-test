export function base64FileConvert(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            const base64String = event.target?.result;
            if (typeof base64String === 'string') {
                resolve(base64String);
            }
            reject('err:base64convert-invalid file');
        };
        reader.onerror = (error) => {
            reject(error);
        };
        reader.readAsDataURL(file);
    });
}
