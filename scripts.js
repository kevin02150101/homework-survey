document.addEventListener('DOMContentLoaded', function() {
    // 平滑捲動
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 正態分布曲線生成函數
    function generateNormalDistributionData(mean, stdDev, points, maxPercentage) {
        const data = [];
        const step = (6 * stdDev) / (points - 1);
        
        for (let i = 0; i < points; i++) {
            const x = mean - 3 * stdDev + i * step;
            // 計算正態分布的概率密度
            const y = (1 / (stdDev * Math.sqrt(2 * Math.PI))) * 
                      Math.exp(-0.5 * Math.pow((x - mean) / stdDev, 2));
            data.push(y);
        }
        
        // 找出最大值並進行縮放
        const maxY = Math.max(...data);
        const scaledData = data.map(y => (y / maxY) * maxPercentage);
        
        return scaledData;
    }
    
    // 生成正態分布曲線的標籤（x軸值）
    function generateDistributionLabels(mean, stdDev, points) {
        const labels = [];
        const step = (6 * stdDev) / (points - 1);
        
        for (let i = 0; i < points; i++) {
            const x = mean - 3 * stdDev + i * step;
            labels.push(x.toFixed(1));
        }
        
        return labels;
    }

    // 設置通用圖表樣式
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    font: {
                        size: 14
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.dataset.label + ': ' + context.parsed.y + '%';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Percentage (%)'
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Hours/Minutes'
                }
            }
        }
    };
    
    // 顏色設定
    const backgroundColor = 'rgba(54, 162, 235, 0.7)';
    const borderColor = 'rgba(54, 162, 235, 1)';
    
    // Homework Time Statistical Analysis
    const homeworkData = [
        { category: 'Less than 1 hour', value: 0.5, percentage: 17.4 },
        { category: '1-2 hours', value: 1.5, percentage: 65.2 },
        { category: '3-4 hours', value: 3.5, percentage: 13.0 },
        { category: '4+ hours', value: 4.5, percentage: 4.4 }
    ];
    
    // Calculate statistics for homework time
    const homeworkStats = calculateStatistics(homeworkData);
    
    // Homework Time Chart
    const homeworkCtx = document.getElementById('homeworkChart').getContext('2d');
    
    const points = 50; // 曲線的平滑度
    const maxHomeworkPercentage = 70; // 設置一個更好的最大值，用於縮放曲線
    
    // 生成正態分布的數據點
    const homeworkCurveData = generateNormalDistributionData(
        homeworkStats.mean, 
        homeworkStats.stdDev, 
        points, 
        maxHomeworkPercentage
    );
    
    // 生成 x 軸標籤
    const homeworkCurveLabels = generateDistributionLabels(
        homeworkStats.mean, 
        homeworkStats.stdDev, 
        points
    );
    
    // 創建圖表
    new Chart(homeworkCtx, {
        type: 'line',
        data: {
            labels: homeworkCurveLabels,
            datasets: [
                {
                    label: 'Homework Time Distribution',
                    data: homeworkCurveData,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + '%';
                        }
                    }
                },
                title: {
                    display: true,
                    text: [
                        'Mean: ' + homeworkStats.mean.toFixed(2) + ' hours',
                        'Median: ' + homeworkStats.median.toFixed(2) + ' hours',
                        'Mode: 1-2 hours',
                        'Standard Deviation: ' + homeworkStats.stdDev.toFixed(2) + ' hours',
                        'Skewness: ' + homeworkStats.skewness.toFixed(2) + ' | Kurtosis: ' + homeworkStats.kurtosis.toFixed(2),
                        'Distribution: ' + homeworkStats.normalityAssessment
                    ],
                    font: {
                        size: 12
                    },
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Hours'
                    }
                }
            }
        }
    });
    
    // Social Media Time Statistical Analysis
    const socialMediaData = [
        { category: 'Less than 1 hour', value: 0.5, percentage: 21.7 },
        { category: '1-2 hours', value: 1.5, percentage: 34.8 },
        { category: '3-4 hours', value: 3.5, percentage: 30.4 },
        { category: 'Other', value: 5, percentage: 13.0 }
    ];
    
    // Calculate statistics for social media time
    const socialMediaStats = calculateStatistics(socialMediaData);
    
    // Social Media Time Chart
    const socialMediaCtx = document.getElementById('socialMediaChart').getContext('2d');
    
    const maxSocialMediaPercentage = 70; // 設置一個更好的最大值，用於縮放曲線
    
    // 生成正態分布的數據點
    const socialMediaCurveData = generateNormalDistributionData(
        socialMediaStats.mean, 
        socialMediaStats.stdDev, 
        points, 
        maxSocialMediaPercentage
    );
    
    // 生成 x 軸標籤
    const socialMediaCurveLabels = generateDistributionLabels(
        socialMediaStats.mean, 
        socialMediaStats.stdDev, 
        points
    );
    
    // 創建圖表
    new Chart(socialMediaCtx, {
        type: 'line',
        data: {
            labels: socialMediaCurveLabels,
            datasets: [
                {
                    label: 'Social Media Time Distribution',
                    data: socialMediaCurveData,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + '%';
                        }
                    }
                },
                title: {
                    display: true,
                    text: [
                        'Mean: ' + socialMediaStats.mean.toFixed(2) + ' hours',
                        'Median: ' + socialMediaStats.median.toFixed(2) + ' hours',
                        'Mode: 1-2 hours',
                        'Standard Deviation: ' + socialMediaStats.stdDev.toFixed(2) + ' hours',
                        'Skewness: ' + socialMediaStats.skewness.toFixed(2) + ' | Kurtosis: ' + socialMediaStats.kurtosis.toFixed(2),
                        'Distribution: ' + socialMediaStats.normalityAssessment
                    ],
                    font: {
                        size: 12
                    },
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Hours'
                    }
                }
            }
        }
    });
    
    // Multitasking Categories
    const multitaskingData = [
        { category: 'Never', value: 0, percentage: 13.0 },
        { category: 'Rarely', value: 1, percentage: 34.8 },
        { category: 'Sometimes', value: 2, percentage: 43.5 },
        { category: 'Always', value: 3, percentage: 8.7 }
    ];
    
    // Calculate statistics for multitasking
    const multitaskingStats = calculateStatistics(multitaskingData);
    
    // Multitasking Habits Chart
    const multitaskingCtx = document.getElementById('multitaskingChart').getContext('2d');
    
    const maxMultitaskingPercentage = 70; // 設置一個更好的最大值，用於縮放曲線
    
    // 生成正態分布的數據點
    const multitaskingCurveData = generateNormalDistributionData(
        multitaskingStats.mean, 
        multitaskingStats.stdDev, 
        points, 
        maxMultitaskingPercentage
    );
    
    // 生成 x 軸標籤
    const multitaskingCurveLabels = generateDistributionLabels(
        multitaskingStats.mean, 
        multitaskingStats.stdDev, 
        points
    );
    
    // 創建圖表
    new Chart(multitaskingCtx, {
        type: 'line',
        data: {
            labels: multitaskingCurveLabels,
            datasets: [
                {
                    label: 'Social Media During Homework Distribution',
                    data: multitaskingCurveData,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + '%';
                        }
                    }
                },
                title: {
                    display: true,
                    text: [
                        'Mean: ' + multitaskingStats.mean.toFixed(2) + ' (0=Never, 3=Always)',
                        'Median: ' + multitaskingStats.median.toFixed(2),
                        'Mode: Sometimes',
                        'Standard Deviation: ' + multitaskingStats.stdDev.toFixed(2),
                        'Skewness: ' + multitaskingStats.skewness.toFixed(2) + ' | Kurtosis: ' + multitaskingStats.kurtosis.toFixed(2),
                        'Distribution: ' + multitaskingStats.normalityAssessment
                    ],
                    font: {
                        size: 12
                    },
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Frequency'
                    }
                }
            }
        }
    });
    
    // Procrastination Data
    const procrastinationData = [
        { category: '0-15 minutes', value: 7.5, percentage: 26.1 },
        { category: '16-30 minutes', value: 23, percentage: 39.1 },
        { category: '31-60 minutes', value: 45, percentage: 21.7 },
        { category: '60+ minutes', value: 75, percentage: 13.0 }
    ];
    
    // Calculate statistics for procrastination
    const procrastinationStats = calculateStatistics(procrastinationData);
    
    // Procrastination Trend Chart
    const procrastinationCtx = document.getElementById('procrastinationChart').getContext('2d');
    
    const maxProcrastinationPercentage = 70; // 設置一個更好的最大值，用於縮放曲線
    
    // 生成正態分布的數據點
    const procrastinationCurveData = generateNormalDistributionData(
        procrastinationStats.mean, 
        procrastinationStats.stdDev, 
        points, 
        maxProcrastinationPercentage
    );
    
    // 生成 x 軸標籤
    const procrastinationCurveLabels = generateDistributionLabels(
        procrastinationStats.mean, 
        procrastinationStats.stdDev, 
        points
    );
    
    // 創建圖表
    new Chart(procrastinationCtx, {
        type: 'line',
        data: {
            labels: procrastinationCurveLabels,
            datasets: [
                {
                    label: 'Social Media Before Homework Distribution',
                    data: procrastinationCurveData,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + '%';
                        }
                    }
                },
                title: {
                    display: true,
                    text: [
                        'Mean: ' + procrastinationStats.mean.toFixed(2) + ' minutes',
                        'Median: ' + procrastinationStats.median.toFixed(2) + ' minutes',
                        'Mode: 16-30 minutes',
                        'Standard Deviation: ' + procrastinationStats.stdDev.toFixed(2) + ' minutes',
                        'Skewness: ' + procrastinationStats.skewness.toFixed(2) + ' | Kurtosis: ' + procrastinationStats.kurtosis.toFixed(2),
                        'Distribution: ' + procrastinationStats.normalityAssessment
                    ],
                    font: {
                        size: 12
                    },
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Minutes'
                    }
                }
            }
        }
    });

    // 視窗滾動監聽器（滾動時顯示動畫）
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.card, .chart-wrapper');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // 初始設置隱藏元素
    document.querySelectorAll('.card, .chart-wrapper').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // 監聽滾動事件
    window.addEventListener('scroll', animateOnScroll);
    
    // 初始調用滾動動畫
    animateOnScroll();
    
    // Update normality test results
    updateNormalityResults();
});

// Function to update normality test results in HTML
function updateNormalityResults() {
    // Get all statistics
    const homeworkData = [
        { category: 'Less than 1 hour', value: 0.5, percentage: 17.4 },
        { category: '1-2 hours', value: 1.5, percentage: 65.2 },
        { category: '3-4 hours', value: 3.5, percentage: 13.0 },
        { category: '4+ hours', value: 4.5, percentage: 4.4 }
    ];
    
    const socialMediaData = [
        { category: 'Less than 1 hour', value: 0.5, percentage: 21.7 },
        { category: '1-2 hours', value: 1.5, percentage: 34.8 },
        { category: '3-4 hours', value: 3.5, percentage: 30.4 },
        { category: 'Other', value: 5, percentage: 13.0 }
    ];
    
    const multitaskingData = [
        { category: 'Never', value: 0, percentage: 13.0 },
        { category: 'Rarely', value: 1, percentage: 34.8 },
        { category: 'Sometimes', value: 2, percentage: 43.5 },
        { category: 'Always', value: 3, percentage: 8.7 }
    ];
    
    const procrastinationData = [
        { category: '0-15 minutes', value: 7.5, percentage: 26.1 },
        { category: '16-30 minutes', value: 23, percentage: 39.1 },
        { category: '31-60 minutes', value: 45, percentage: 21.7 },
        { category: '60+ minutes', value: 75, percentage: 13.0 }
    ];
    
    // Calculate statistics for each dataset
    const homeworkStats = calculateStatistics(homeworkData);
    const socialMediaStats = calculateStatistics(socialMediaData);
    const multitaskingStats = calculateStatistics(multitaskingData);
    const procrastinationStats = calculateStatistics(procrastinationData);
    
    // Update HTML elements with results
    document.getElementById('homework-skewness').textContent = homeworkStats.skewness.toFixed(3);
    document.getElementById('homework-kurtosis').textContent = homeworkStats.kurtosis.toFixed(3);
    document.getElementById('homework-normality').textContent = homeworkStats.normalityAssessment;
    
    document.getElementById('social-skewness').textContent = socialMediaStats.skewness.toFixed(3);
    document.getElementById('social-kurtosis').textContent = socialMediaStats.kurtosis.toFixed(3);
    document.getElementById('social-normality').textContent = socialMediaStats.normalityAssessment;
    
    document.getElementById('multitask-skewness').textContent = multitaskingStats.skewness.toFixed(3);
    document.getElementById('multitask-kurtosis').textContent = multitaskingStats.kurtosis.toFixed(3);
    document.getElementById('multitask-normality').textContent = multitaskingStats.normalityAssessment;
    
    document.getElementById('procrastination-skewness').textContent = procrastinationStats.skewness.toFixed(3);
    document.getElementById('procrastination-kurtosis').textContent = procrastinationStats.kurtosis.toFixed(3);
    document.getElementById('procrastination-normality').textContent = procrastinationStats.normalityAssessment;
    
    // Generate summary observations
    const observations = generateNormalityObservations(homeworkStats, socialMediaStats, multitaskingStats, procrastinationStats);
    document.getElementById('normality-observations').innerHTML = observations;
}

// Function to generate normality observations summary
function generateNormalityObservations(homework, social, multitask, procrastination) {
    const observations = [];
    
    // Count normal vs non-normal distributions
    const datasets = [homework, social, multitask, procrastination];
    const names = ['作業時間', '社群媒體時間', '多工頻率', '拖延時間'];
    
    let normalCount = 0;
    let rightSkewedCount = 0;
    let leftSkewedCount = 0;
    
    datasets.forEach((stats, index) => {
        if (stats.isNormal) {
            normalCount++;
            observations.push(`${names[index]}: 正態分布`);
        } else if (stats.normalityAssessment.includes('右偏')) {
            rightSkewedCount++;
            observations.push(`${names[index]}: 右偏分布（長尾在右側）`);
        } else if (stats.normalityAssessment.includes('左偏')) {
            leftSkewedCount++;
            observations.push(`${names[index]}: 左偏分布（長尾在左側）`);
        } else {
            observations.push(`${names[index]}: ${stats.normalityAssessment}`);
        }
    });
    
    // Add summary
    const total = datasets.length;
    observations.push(`<strong>整體評估:</strong> ${total}個數據集中有${normalCount}個呈現正態分布`);
    
    if (rightSkewedCount > 0) {
        observations.push(`${rightSkewedCount}個數據集顯示右偏模式（表示大多數值集中在較低端）`);
    }
    
    if (leftSkewedCount > 0) {
        observations.push(`${leftSkewedCount}個數據集顯示左偏模式（表示大多數值集中在較高端）`);
    }
    
    return observations.map(obs => `<li>${obs}</li>`).join('');
}
function calculateStatistics(data) {
    // Calculate weighted values for mean and standard deviation
    let totalWeightedValue = 0;
    let totalPercentage = 0;
    
    // Calculate mean
    data.forEach(item => {
        totalWeightedValue += item.value * item.percentage;
        totalPercentage += item.percentage;
    });
    
    const mean = totalWeightedValue / totalPercentage;
    
    // Calculate standard deviation
    let sumSquaredDiffs = 0;
    
    data.forEach(item => {
        const diff = item.value - mean;
        sumSquaredDiffs += (diff * diff) * item.percentage;
    });
    
    const variance = sumSquaredDiffs / totalPercentage;
    const stdDev = Math.sqrt(variance);
    
    // Calculate skewness
    let sumCubedDiffs = 0;
    
    data.forEach(item => {
        const diff = item.value - mean;
        sumCubedDiffs += (diff * diff * diff) * item.percentage;
    });
    
    const skewness = sumCubedDiffs / (totalPercentage * Math.pow(stdDev, 3));
    
    // Calculate median (using cumulative percentages)
    let cumulativePercentage = 0;
    let median = 0;
    
    // Sort data by value
    const sortedData = [...data].sort((a, b) => a.value - b.value);
    
    // Find the value where the cumulative percentage crosses 50%
    for (let i = 0; i < sortedData.length; i++) {
        cumulativePercentage += sortedData[i].percentage;
        if (cumulativePercentage >= 50) {
            // Linear interpolation for more accurate median
            if (i > 0) {
                const prevCumulative = cumulativePercentage - sortedData[i].percentage;
                const proportion = (50 - prevCumulative) / (cumulativePercentage - prevCumulative);
                median = sortedData[i-1].value + proportion * (sortedData[i].value - sortedData[i-1].value);
            } else {
                median = sortedData[i].value;
            }
            break;
        }
    }
    
    // Calculate kurtosis for additional normality assessment
    let sumFourthDiffs = 0;
    
    data.forEach(item => {
        const diff = item.value - mean;
        sumFourthDiffs += (diff * diff * diff * diff) * item.percentage;
    });
    
    const kurtosis = sumFourthDiffs / (totalPercentage * Math.pow(stdDev, 4)) - 3; // Excess kurtosis
    
    // Determine distribution type based on skewness and kurtosis
    let distributionType = 'Normal';
    let normalityAssessment = '正態分布';
    let isNormal = true;

    // Check skewness first
    if (Math.abs(skewness) > 0.5) {
        isNormal = false;
        if (skewness > 0.5) {
            distributionType = 'Right-skewed';
            normalityAssessment = '右偏分布（非正態）';
        } else {
            distributionType = 'Left-skewed';
            normalityAssessment = '左偏分布（非正態）';
        }
    }

    // Check kurtosis for additional assessment
    if (Math.abs(kurtosis) > 0.5) {
        if (isNormal) {
            isNormal = false;
            if (kurtosis > 0.5) {
                normalityAssessment = '尖峰分布（非正態）';
                distributionType = 'Heavy-tailed';
            } else {
                normalityAssessment = '平峰分布（非正態）';
                distributionType = 'Light-tailed';
            }
        } else {
            // Add kurtosis information to existing non-normal assessment
            if (kurtosis > 0.5) {
                normalityAssessment += '，且尾部較重';
            } else if (kurtosis < -0.5) {
                normalityAssessment += '，且尾部較輕';
            }
        }
    }

    // If both skewness and kurtosis are within normal ranges, confirm normality
    if (Math.abs(skewness) <= 0.5 && Math.abs(kurtosis) <= 0.5) {
        normalityAssessment = '正態分布';
        distributionType = 'Normal';
    }

    return {
        mean: mean,
        median: median,
        stdDev: stdDev,
        skewness: skewness,
        kurtosis: kurtosis,
        distributionType: distributionType,
        normalityAssessment: normalityAssessment,
        isNormal: isNormal
    };
}
