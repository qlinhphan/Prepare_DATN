import React, { useRef, useCallback, useEffect } from 'react';
import { Modal } from 'antd';
import Webcam from "react-webcam";

interface Iprops {
    isModalOpenCamera: boolean;
    setIsModalOpenCamera: (v: boolean) => void;
}

const ViaCamera: React.FC<Iprops> = ({
    isModalOpenCamera,
    setIsModalOpenCamera
}) => {

    function refreshPage() {
        window.location.reload();
    }

    const webcamRef = useRef<Webcam | null>(null);

    const mimeType = "image/jpeg"; // MIME type for JPEG image
    const fileName = "image.jpg";
    function base64ToFile(
        base64String: string,
        fileName: string
    ): File {
        const arr = base64String.split(",");
        const mimeMatch = arr[0].match(/:(.*?);/);
        const mimeType = mimeMatch ? mimeMatch[1] : "image/jpeg";

        const byteString = atob(arr[1]);
        const byteArray = new Uint8Array(byteString.length);

        for (let i = 0; i < byteString.length; i++) {
            byteArray[i] = byteString.charCodeAt(i);
        }

        return new File([byteArray], fileName, { type: mimeType });
    }

    const get5Imgs = async () => {
        for (let i = 0; i < 6; i++) {

            setTimeout(() => {
                if (webcamRef.current != null) {
                    const imageSrc = webcamRef.current.getScreenshot();
                    if (imageSrc != null) {
                        const rs = base64ToFile(imageSrc, fileName)
                        console.log('rs: ', rs)
                    }

                }

            }, i * 1000)
        }
    }
    useEffect(() => {
        if (!webcamRef.current) {
            console.log("Webcam chưa sẵn sàng");
            return;
        } else {
            if (isModalOpenCamera == true) {
                get5Imgs()
            }
        }

        // const imageSrc = webcamRef.current.getScreenshot();
        // // console.log("Ảnh base64:", imageSrc);

        // if (imageSrc != null) {
        //     const rs = base64ToFile(imageSrc, fileName)
        //     console.log('rs: ', rs)
        // }

    }, [isModalOpenCamera]);

    return (
        <Modal
            title="Camera"
            open={isModalOpenCamera}
            onOk={() => { setIsModalOpenCamera(false), refreshPage() }}
            onCancel={() => { setIsModalOpenCamera(false), refreshPage() }}
        >
            <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={{
                    width: 470,
                    height: 300,
                    facingMode: "user"
                }}
            />

            {/* <button onClick={capture}>Capture photo</button> */}
        </Modal>
    );
};

export default ViaCamera;
